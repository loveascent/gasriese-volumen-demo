// Block Saturn: Ringe (dünne Scheibe als Volumen, Dichte-Rauschen = gleiche „Flauschigkeit“ wie die Wolken) und die sieben großen Monde, alles aus Code, ohne Bild.
// Maßstab: Planetenradius der Szene rp = R·(1−t) entspricht 60 268 km (Saturn-Äquatorradius); alle Radien/Bahnen in km × (rp / 60 268).
// Quellen:
//  · Ringe: Dichteprofil, Lücken, Feinstruktur (Ringfäden) und Farbe 1:1 aus der Live-Seite: procedural-planets src/gas/shader/ringe.ts (ringDensity) und
//    src/vorlagen/saturn.ts (Ringe innen 1,24 · außen 2,27 Planetenradien, Farbe #d8c7a4, Deckkraft 0,9, Fadenkontrast 0,6). Nichts davon erfunden.
//    Neu ist nur die Darstellung als dünnes Volumen (Dicke + Flauschigkeit wie die Wolken) statt flacher Scheibe.
//  · Mond-Radien (Mittel der drei Achsen) und visuelle Albedo: NASA NSSDC „Saturnian Satellite Fact Sheet“ (saturniansatfact.html).
//  · Bahnhalbachsen a, Umlaufzeiten P und Anfangsphase (mittlere Länge = Knoten + Perizentrum + mittlere Anomalie, Epoche J2000 = 2000-01-01.5):
//    NASA/JPL SSD „Planetary Satellite Mean Elements“ (ssd.jpl.nasa.gov/sats/elem/, Satz SAT441). Bahnen kreisförmig in der Äquatorebene (Exzentrizität ≤ 0,03, Neigung ≈ 0 außer Iapetus 7,6°: nicht abgebildet).
//  · Streuung der dünnen Scheibe: Einfachstreuung der planparallelen Schicht (Chandrasekhar 1960); Schatten des Planeten als Zylinder.
export const WGSL_SATURN = /* wgsl */`
const RS_KM = 60268.0;
// Ringprofil: Kopie von ringDensity (procedural-planets src/gas/shader/ringe.ts); r in Planetenradien, footprint = Pixelbreite auf der Ringebene in Planetenradien
const RING_IN: f32 = 1.24; const RING_OUT: f32 = 2.27; const RING_OP: f32 = 0.9; const RING_FADEN: f32 = 0.6;
fn ringHash21(p: vec2<f32>) -> f32 {
  var q = fract(p * vec2<f32>(123.34, 456.21));
  q += dot(q, q + 45.32);
  return fract(q.x * q.y);
}
fn smoothHash(x: f32, salt: f32) -> f32 {
  let i = floor(x);
  let f = fract(x);
  return mix(ringHash21(vec2<f32>(i, salt)), ringHash21(vec2<f32>(i + 1.0, salt)), f * f * (3.0 - 2.0 * f));
}
fn ringDichte(r: f32, footprint: f32) -> f32 {
  let inner = RING_IN; let outer = RING_OUT;
  if (r < inner || r > outer) { return 0.0; }
  let x = (r - inner) / (outer - inner);
  var d = smoothstep(0.0, 0.08, x) * (1.0 - smoothstep(0.93, 1.0, x));
  d *= mix(0.35, 1.0, smoothstep(0.18, 0.35, x));
  d *= 1.0 - 0.9 * (smoothstep(0.60, 0.62, x) - smoothstep(0.66, 0.68, x));
  d *= 1.0 - 0.6 * (smoothstep(0.86, 0.865, x) - smoothstep(0.87, 0.875, x));
  let span = footprint / (outer - inner);
  let fineW = 1.0 - smoothstep(0.5 / 420.0, 2.0 / 420.0, span);
  let coarseW = 1.0 - smoothstep(0.5 / 90.0, 2.0 / 90.0, span);
  let fine = mix(0.5, smoothHash(x * 420.0, 3.0), fineW) * 0.5 + mix(0.5, smoothHash(x * 90.0, 7.0), coarseW) * 0.5;
  d *= mix(1.0, fine * 1.4 + 0.3 * (1.0 - fineW), RING_FADEN);
  return clamp(d, 0.0, 1.0) * RING_OP;
}
// Ringfarbe der Live-Seite (#d8c7a4 linear)
const RING_FARBE = vec3<f32>(0.672, 0.571, 0.371);
fn planetSchatten(p: vec3<f32>, sun: vec3<f32>, rp: f32) -> bool {
  let d = dot(p, sun);
  return d < 0.0 && length(p - d * sun) < rp;
}
// Ring-Beitrag zur optischen Tiefe auf dem Weg von p zur Sonne (Schatten der Ringe auf dem Planeten); 0 wenn Ringe aus
fn ringSunTau(p: vec3<f32>, sun: vec3<f32>) -> f32 {
  if (P[15].x < 0.5 || abs(sun.z) < 0.02) { return 0.0; }
  let t = -p.z / sun.z;
  if (t <= 0.0) { return 0.0; }
  let q = p + sun * t;
  let rp = P[6].x * (1.0 - P[6].y);
  let dd = ringDichte(length(q.xy) / rp, 0.02);
  return -log(max(1.0 - 0.85 * dd, 0.05)) * P[15].w / abs(sun.z);   // Live-Seite: Licht × (1 − 0,85·Dichte)
}

fn monde(i: i32) -> vec4<f32> {   // (a [km], Radius [km], Albedo, P [d]); Phase L0 [°] in mondL0
  switch (i) {
    case 0: { return vec4<f32>(186000.0, 198.7, 0.6, 0.942422); }      // Mimas
    case 1: { return vec4<f32>(238400.0, 252.0, 1.0, 1.370218); }      // Enceladus
    case 2: { return vec4<f32>(295000.0, 530.7, 0.8, 1.887802); }      // Tethys
    case 3: { return vec4<f32>(377700.0, 561.3, 0.7, 2.736916); }      // Dione
    case 4: { return vec4<f32>(527200.0, 763.3, 0.7, 4.517503); }      // Rhea
    case 5: { return vec4<f32>(1221900.0, 2575.0, 0.22, 15.945448); }  // Titan
    default: { return vec4<f32>(3561700.0, 734.7, 0.275, 79.331002); } // Iapetus (Mittel der Albedo 0,05 / 0,5)
  }
}
fn mondL0(i: i32) -> f32 {
  switch (i) { case 0: { return 141.9; } case 1: { return 176.5; } case 2: { return 248.3; } case 3: { return 328.0; } case 4: { return 209.5; } case 5: { return 168.6; } default: { return 55.8; } }
}

// Ringe und Monde über dem Planeten-Volumen: Lp = Strahlung des Planeten (trace)
fn saturnKomposit(ro: vec3<f32>, rd: vec3<f32>, sun: vec3<f32>, rng: ptr<function, u32>, Lp: vec3<f32>, tiefe: f32, bg: vec3<f32>) -> vec3<f32> {
  if (P[15].x < 0.5 && P[15].y < 0.5) { return Lp + bg; }
  let rp = P[6].x * (1.0 - P[6].y); let s = rp / RS_KM;
  let E = P[5].w; let cosS = dot(-sun, rd); let ph = hg(cosS, P[8].w);
  // undurchsichtig: Planetenkugel und Monde
  var tOp = tiefe; var Lop = Lp + bg;   // Planet: Tiefe der undurchsichtigen Haut aus dem Volumen selbst (kein Kugel-Ersatz)
  if (P[15].y > 0.5) {
    for (var i = 0; i < 7; i++) {
      let m = monde(i);
      let lam = radians(mondL0(i) + 360.0 * P[16].x / m.w);
      let pos = vec3<f32>(cos(lam), sin(lam), 0.0) * m.x * s;
      let rm = m.y * s * P[16].y;
      let oc = ro - pos; let bm = dot(oc, rd); let cm = dot(oc, oc) - rm * rm; let dm = bm * bm - cm;
      if (dm > 0.0) {
        let tm = -bm - sqrt(dm);
        if (tm > 0.0 && tm < tOp) {
          tOp = tm; let hp = ro + rd * tm; let n = normalize(hp - pos);
          let mu0 = max(dot(n, sun), 0.0); let mu = max(dot(n, -rd), 1e-3);
          var alb = vec3<f32>(m.z);
          if (i == 5) { alb = vec3<f32>(0.95, 0.62, 0.30) * m.z * 1.6; }                         // Titan: oranger Dunst
          var lit = 1.0; if (planetSchatten(hp, sun, rp)) { lit = 0.0; }
          Lop = alb * E * ph * 2.0 * mu0 / (mu0 + mu) * lit;                                     // Lommel–Seeliger wie v2
        }
      }
    }
  }
  var Lr = vec3<f32>(0.0); var Tr = 1.0;
  if (P[15].x > 0.5) {
    let H = P[15].y * 0.0 + P[15].z;                                                              // halbe Ringdicke (Szene)
    let Rout = RING_OUT * rp;
    var t0 = 0.0; var t1 = tOp;
    if (abs(rd.z) > 1e-6) { let ta = (-H - ro.z) / rd.z; let tb = (H - ro.z) / rd.z; t0 = max(t0, min(ta, tb)); t1 = min(t1, max(ta, tb)); }
    else if (abs(ro.z) > H) { t1 = -1.0; }
    let a2 = dot(rd.xy, rd.xy); let b2 = dot(ro.xy, rd.xy); let c2 = dot(ro.xy, ro.xy) - Rout * Rout;
    if (a2 > 1e-8) { let d2 = b2 * b2 - a2 * c2; if (d2 < 0.0) { t1 = -1.0; } else { t0 = max(t0, (-b2 - sqrt(d2)) / a2); t1 = min(t1, (-b2 + sqrt(d2)) / a2); } }
    else if (c2 > 0.0) { t1 = -1.0; }
    if (t1 > t0) {
      let N = 48; let h = (t1 - t0) / f32(N); var t = t0 + rnd(rng) * h;
      let fuss = 0.5 * (t0 + t1) * (2.0 * P[1].w / P[0].y) / max(abs(rd.z), 0.02) / rp;   // Pixelbreite auf der Ringebene (Planetenradien)
      for (var k = 0; k < N; k++) {
        let p = ro + rd * t; let rr = length(p.xy) / rp;
        let dens = ringDichte(rr, fuss);
        if (dens > 0.0) {
          let tauV = -log(1.0 - min(dens, 0.98)) * P[15].w;   // senkrechte optische Tiefe: so dunkel wie die Deckkraft der Live-Seite
          let fl = clamp(2.0 * fbm(vec3<f32>(rr * 240.0, atan2(p.y, p.x) * 2.0, p.z * P[16].z * 3.0), 3.0), 0.0, 2.5);   // Flauschigkeit: gleiche Rausch-Dichte wie die Wolken
          let st = tauV / (2.0 * H) * fl; let a = exp(-st * h);
          let dz = select(p.z + H, H - p.z, sun.z > 0.0) / max(abs(sun.z), 0.02);
          var lit = exp(-st * dz); if (planetSchatten(p, sun, rp)) { lit = 0.0; }
          Lr += Tr * (1.0 - a) * RING_FARBE * (0.2 + 1.1 * pow(dens / RING_OP, 2.0)) * P[16].w * ph * E * lit;   // dichter = heller (Kontrast der Ringfäden, Gestaltung)
          Tr *= a; if (Tr < 0.003) { break; }
        }
        t += h;
      }
    }
  }
  return Lr + Tr * Lop;
}
`;
