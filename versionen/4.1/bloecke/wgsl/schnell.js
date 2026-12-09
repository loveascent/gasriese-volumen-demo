// Block Schnell (v2): dasselbe Volumen wie v1 (medium.js, licht.js), aber ausgerechnet statt ausgewürfelt – ein Durchgang, kein Rauschen, keine Mittelung.
// Übernommen aus procedural-planets Branch argh-schnell (src/gas/original/schnell.ts, eigener Code): Haut als Höhenkarte (Relief Mapping, Policarpo u. a. 2005),
// Licht geschlossen gelöst (Lommel–Seeliger, Chandrasekhar 1960) statt Schattenstrahl je Schritt, Dunst mit 5 festen Schritten (Nishita u. a. 1993).
// Änderung gegenüber dort: Farbe direkt aus der Äquirektangular-Karte (texSphere), Ergebnis in den Akkumulationspuffer (hdr.js: Belichtung, Sterne).
export const WGSL_SCHNELL_KERN = /* wgsl */`
fn farbeL(n: vec3<f32>, lod: f32) -> vec3<f32> { return texSphere(n); }   // Demo: Karte ohne Mip-Stufen, lod entfällt
// Radius der Haut in Richtung n (Szenen-Einheiten)
fn hautR(n: vec3<f32>, lod: f32) -> f32 {
  let f = P[6].z;
  return P[6].x * (1.0 - P[6].y) / max(length(n * (vec3<f32>(1.0 - f) + f * farbeL(n, lod))), 1e-3);
}
fn kugel(o: vec3<f32>, d: vec3<f32>, r: f32) -> vec2<f32> {   // Eintritt, Austritt; x > y = vorbei
  let b = dot(o, d); let disc = b * b - dot(o, o) + r * r;
  if (disc < 0.0) { return vec2<f32>(1.0, -1.0); }
  let s = sqrt(disc);
  return vec2<f32>(-b - s, -b + s);
}
fn dunstD(p: vec3<f32>) -> f32 {   // Dichte der Atmosphäre wie in medium()
  let r = length(p) / P[6].x;
  return clamp(max(0.999999 - r, 0.0) / max(P[8].z, 1e-4), 0.0, 1.0) * P[8].y;
}
// Durchlässigkeit vom Punkt zur Sonne: Planet als weiche Kugel mittlerer Höhe, Dunst in 4 Schritten
fn sonneDunst(p: vec3<f32>, sun: vec3<f32>, rm: f32) -> f32 {
  let b = dot(p, sun);
  var frei = 1.0;
  if (b < 0.0) { frei = smoothstep(rm - 1.5, rm + 1.5, length(p - sun * b)); }
  if (frei <= 0.0) { return 0.0; }
  let k = kugel(p, sun, P[6].x);
  let h = max(k.y, 0.0) / 3.0;
  var tau = 0.0;
  for (var i = 0; i < 3; i++) { tau += dunstD(p + sun * (h * (f32(i) + 0.5))) * h; }
  return frei * exp(-tau);
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = u32(P[0].x); let H = u32(P[0].y);
  if (gid.x >= W || gid.y >= H) { return; }
  let aspect = P[0].x / P[0].y;
  let ndc = ((vec2<f32>(gid.xy) + 0.5) / vec2<f32>(P[0].x, P[0].y) * 2.0 - 1.0) * vec2<f32>(1.0, -1.0);
  let ro = toObj(P[1].xyz);
  let rd = toObj(normalize(P[4].xyz + (P[2].xyz * (ndc.x * aspect) + P[3].xyz * ndc.y) * P[1].w));
  let sun = normalize(toObj(P[5].xyz));
  let R = P[6].x; let f = P[6].z; let t = P[6].y;
  let rLo = R * (1.0 - t);                       // tiefste Haut (C = 1)
  let rHi = rLo / max(1.0 - f, 0.05);            // höchste Haut (C = 0)
  let rm = 0.5 * (rLo + rHi);
  let px = vec2<i32>(gid.xy);

  let bound = kugel(ro, rd, R);
  if (bound.x > bound.y || bound.y <= 0.0) {
    acc[gid.y * W + gid.x] = vec4<f32>(0.0, 0.0, 0.0, 1.0); return;
  }

  // Pixelbreite am Planeten in Texeln der Referenz → Mip-Stufe
  let pixel = max(length(ro) - rm, 1.0) * 2.0 * P[1].w / P[0].y;
  let texel = rm * 1.5707963 / f32(textureDimensions(tex).x);
  let lodF = max(log2(pixel / texel), 0.0);
  let lodN = max(log2(1.0 / texel), lodF);         // Neigung über etwa eine freie Weglänge (1 Einheit bei Dichte 1)
  let lodH = max(log2(1.0 / texel) - 3.0, lodF);   // Höhe: leicht geglättet, wie die Volumenmittelung der Demo

  // ---------- Treffer mit der Höhenkarte ----------
  var hit = false; var th = 0.0;
  let aussen = kugel(ro, rd, rHi);
  if (aussen.x <= aussen.y && aussen.y > 0.0) {
    let innen = kugel(ro, rd, rLo);
    var lo = max(aussen.x, 0.0);
    var ende = aussen.y;
    let kern = innen.x <= innen.y && innen.x > 0.0;
    if (kern) { ende = innen.x; }
    let h = (ende - lo) / 8.0;
    var hi = ende;
    for (var i = 1; i <= 8; i++) {
      let tt = lo + h;
      let p = ro + rd * tt; let r = length(p);
      if (r <= hautR(p / r, lodH)) { hi = tt; hit = true; break; }
      lo = tt;
    }
    if (!hit && kern) { hit = true; hi = ende; }
    if (hit) {
      for (var k = 0; k < 4; k++) {
        let m = 0.5 * (lo + hi); let p = ro + rd * m; let r = length(p);
        if (r <= hautR(p / r, lodH)) { hi = m; } else { lo = m; }
      }
      th = hi;
    }
  }

  // ---------- Licht der Haut ----------
  var Ls = vec3<f32>(0.0);
  if (hit) {
    let p = ro + rd * th; let n = normalize(p);
    if (dot(n, sun) > -0.3) {
      // Neigung aus der Höhenkarte
      let e1 = normalize(cross(n, select(vec3<f32>(0.0, 0.0, 1.0), vec3<f32>(1.0, 0.0, 0.0), abs(n.z) > 0.9)));
      let e2 = cross(n, e1);
      let r0 = hautR(n, lodN);
      let d = 1.5 / r0;                            // Winkel zu anderthalb Einheiten Abstand
      let g1 = (hautR(normalize(n + e1 * d), lodN) - r0) / d;
      let g2 = (hautR(normalize(n + e2 * d), lodN) - r0) / d;
      let N = normalize(n - (e1 * g1 + e2 * g2) / r0);
      let mu0 = max(dot(N, sun), 0.0);
      let mu = max(dot(N, -rd), 0.08);
      // Schlagschatten des Reliefs, nur bei tiefer Sonne nötig
      var schatten = 1.0;
      if (mu0 > 0.0 && dot(n, sun) < 0.45) {
        let k = kugel(p, sun, rHi);
        let hs = min(max(k.y, 0.0), 16.0) / 4.0;
        var tau = 0.0;
        for (var i = 0; i < 4; i++) {
          let q = p + sun * (hs * (f32(i) + 0.7)); let r = length(q);
          // Übergang über eine freie Weglänge statt harter Stufe (ColorRamp „Linear“ der Demo)
          tau += P[8].x * hs * clamp((hautR(q / r, lodN) - r) / (1.0 / max(P[8].x, 0.1)), 0.0, 1.0);
        }
        schatten = exp(-tau);
      }
      var hsv = rgb2hsv(farbeL(n, lodF));
      hsv.x = fract(hsv.x + P[7].x + 0.5); hsv.y = clamp(hsv.y * P[7].y, 0.0, 1.0); hsv.z = hsv.z * P[7].z;
      let albedo = clamp(hsv2rgb(hsv), vec3<f32>(0.0), vec3<f32>(1.0));
      let ph = hg(dot(-sun, rd), P[8].w) * P[5].w;
      Ls = albedo * (ph * mu0 / (mu0 + mu) * schatten * sonneDunst(p, sun, rLo));
    }
  }

  // ---------- Dunst vor der Haut bzw. ganz durch ----------
  let t0 = max(bound.x, 0.0);
  let t1 = select(bound.y, th, hit);
  var T = 1.0; var L = vec3<f32>(0.0);
  let hv = (t1 - t0) / 5.0;
  let ph = hg(dot(-sun, rd), P[8].w) * P[5].w;
  for (var i = 0; i < 5; i++) {
    let p = ro + rd * (t0 + hv * (f32(i) + 0.5));
    let st = dunstD(p);
    if (st > 0.0) {
      let a = exp(-st * hv);
      L += T * (1.0 - a) * P[9].rgb * (ph * sonneDunst(p, sun, rm));
      T *= a;
    }
  }
  if (hit) { L += T * Ls; T = 0.0; }
  acc[gid.y * W + gid.x] = vec4<f32>(L, 1.0);
}
`;
