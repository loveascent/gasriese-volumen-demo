// Block Saturn: Ringe (dünne Scheibe als Volumen, Dichte-Rauschen = gleiche „Flauschigkeit“ wie die Wolken) und die acht inneren Jupiter-Monde (Wikipedia „Moons of Jupiter“), alles aus Code, ohne Bild.
// Maßstab: Planetenradius der Szene rp = R·(1−t) entspricht 71 492 km (Jupiter-Äquatorradius); alle Radien/Bahnen in km × (rp / 71 492).
// Quellen:
//  · Ringe: Dichteprofil, Lücken, Feinstruktur (Ringfäden) und Farbe 1:1 aus der Live-Seite: procedural-planets src/gas/shader/ringe.ts (ringDensity) und
//    src/vorlagen/saturn.ts (Ringe innen 1,24 · außen 2,27 Planetenradien, Farbe #d8c7a4, Deckkraft 0,9, Fadenkontrast 0,6). Nichts davon erfunden.
//  · Ring-Abstände für Jupiter (Planetenradius 71 492 km): Innenkante = Beginn des Hauptrings 123 000 km (NASA/JPL Photojournal PIA00657) = 1,72 R;
//    Außenkante = Roche-Grenze für Eisteilchen d = 2,44 R (ρ_Planet/ρ_Eis)^(1/3) = 2,44 × (1,326/0,92)^(1/3) = 2,76 R ≈ 197 000 km
//    (Formel: Roche 1849; Saturn-Gegenprobe: 2,44 × (0,687/0,92)^(1/3) = 2,21 R, Saturns A-Ring endet bei 2,27 R). ρ_Eis 0,92 ist eine Annahme.
//    Neu ist nur die Darstellung als dünnes Volumen (Dicke + Flauschigkeit wie die Wolken) statt flacher Scheibe.
//  · Monde: Namen, mittlere Durchmesser, Bahnhalbachsen a, Umlaufzeiten P aus Wikipedia „Moons of Jupiter“ (Tabelle, Metis bis Kallisto); Albedo aus den Infoboxen der Monde (aus dem Gedächtnis, nicht erneut geprüft). Farben nach dem Aussehen laut Wikipedia. Oberfläche: Krater der Live-Seite (mondkrater.js). Anfangsphasen frei verteilt; Bahnen kreisförmig in der Äquatorebene.
//  · Streuung der dünnen Scheibe: Einfachstreuung der planparallelen Schicht (Chandrasekhar 1960); Schatten des Planeten als Zylinder.
export const WGSL_SATURN = /* wgsl */`
const RS_KM = 71492.0;   // Jupiter-Äquatorradius (NASA Jupiter Fact Sheet)
// Ringprofil: Kopie von ringDensity (procedural-planets src/gas/shader/ringe.ts); r in Planetenradien, footprint = Pixelbreite auf der Ringebene in Planetenradien
// Werte kommen aus den Reglern / dem Planeten der Live-Seite: P[18].yzw = innen, außen, Deckkraft; P[19] = Farbe (linear), Fadenkontrast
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
  let inner = P[18].y; let outer = P[18].z;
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
  d *= mix(1.0, fine * 1.4 + 0.3 * (1.0 - fineW), P[19].w);
  return clamp(d, 0.0, 1.0) * P[18].w;
}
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

fn monde(i: i32) -> vec4<f32> {   // Wikipedia „Moons of Jupiter“: (a [km], Radius = mittlerer Durchmesser/2 [km], Albedo (Fakten-/Infobox-Werte), P [d])
  switch (i) {
    case 0: { return vec4<f32>(128000.0, 21.5, 0.06, 0.2959); }     // Metis
    case 1: { return vec4<f32>(129000.0, 8.2, 0.10, 0.2994); }      // Adrastea
    case 2: { return vec4<f32>(181366.0, 83.5, 0.09, 0.4990); }     // Amalthea
    case 3: { return vec4<f32>(221889.0, 49.3, 0.047, 0.6753); }    // Thebe
    case 4: { return vec4<f32>(421700.0, 1821.3, 0.63, 1.7693); }   // Io
    case 5: { return vec4<f32>(670900.0, 1560.8, 0.67, 3.5504); }   // Europa
    case 6: { return vec4<f32>(1070400.0, 2634.1, 0.43, 7.1556); }  // Ganymed
    default: { return vec4<f32>(1882700.0, 2410.3, 0.22, 16.690); } // Kallisto
  }
}
fn mondL0(i: i32) -> f32 {
  switch (i) { case 0: { return 20.0; } case 1: { return 250.0; } case 2: { return 40.0; } case 3: { return 300.0; } case 4: { return 200.0; } case 5: { return 285.0; } case 6: { return 120.0; } default: { return 330.0; } }
}
// Oberflächenfarbe nach dem Aussehen laut Wikipedia: Io gelb/orange (Schwefel), Europa weißes Eis mit rotbraunen Linien, Ganymed grau-braun mit hellen Flecken,
// Kallisto dunkel braungrau, Amalthea tiefrot, Thebe rötlich, Metis/Adrastea dunkelgrau. n = Punkt auf der Einheitskugel des Mondes
fn mondFarbe(i: i32, n: vec3<f32>) -> vec3<f32> {
  let f = fbm(n * 3.0 + vec3<f32>(f32(i) * 7.3, 1.0, 2.0), 4.0);
  switch (i) {
    case 4: { return mix(vec3<f32>(0.95, 0.70, 0.18), vec3<f32>(0.78, 0.33, 0.08), smoothstep(0.45, 0.8, f)) * mix(1.0, 0.45, step(0.82, f)); }
    case 5: { let l = abs(fbm(n * 5.0 + vec3<f32>(3.0, 8.0, 1.0), 3.0) - 0.5); return mix(vec3<f32>(0.62, 0.38, 0.26), vec3<f32>(0.90, 0.88, 0.82), smoothstep(0.0, 0.05, l)); }
    case 6: { return mix(vec3<f32>(0.40, 0.36, 0.32), vec3<f32>(0.72, 0.70, 0.66), smoothstep(0.4, 0.7, f)); }
    case 7: { return mix(vec3<f32>(0.20, 0.17, 0.15), vec3<f32>(0.34, 0.31, 0.28), f); }
    case 2: { return vec3<f32>(0.42, 0.17, 0.10) * (0.8 + 0.4 * f); }
    case 3: { return vec3<f32>(0.30, 0.17, 0.12) * (0.8 + 0.4 * f); }
    default: { return vec3<f32>(0.30, 0.25, 0.22) * (0.8 + 0.4 * f); }
  }
}

// Ringe und Monde über dem Planeten-Volumen: Lp = Strahlung des Planeten (trace)
fn saturnKomposit(ro: vec3<f32>, rd: vec3<f32>, sun: vec3<f32>, rng: ptr<function, u32>, Lp: vec3<f32>, tiefe: f32, bg: vec3<f32>) -> vec3<f32> {
  if (P[15].x < 0.5 && P[15].y < 0.5) { return Lp + bg; }
  let rp = P[6].x * (1.0 - P[6].y); let s = rp / RS_KM;
  let E = P[5].w; let cosS = dot(-sun, rd); let ph = hg(cosS, P[8].w);
  // undurchsichtig: Planetenkugel und Monde
  var tOp = tiefe; var Lop = Lp + bg;   // Planet: Tiefe der undurchsichtigen Haut aus dem Volumen selbst (kein Kugel-Ersatz)
  if (P[15].y > 0.5) {
    for (var i = 0; i < 8; i++) {
      let m = monde(i);
      let lam = radians(mondL0(i) + 360.0 * P[16].x / m.w);
      let pos = vec3<f32>(cos(lam), sin(lam), 0.0) * m.x * s;
      let rm = m.y * s * P[16].y;
      let oc = ro - pos; let bm = dot(oc, rd); let cm = dot(oc, oc) - rm * rm; let dm = bm * bm - cm;
      if (dm > 0.0) {
        let tm = -bm - sqrt(dm);
        if (tm > 0.0 && tm < tOp) {
          tOp = tm; let hp = ro + rd * tm; let n = normalize(hp - pos);
          let kr = kraterAlle(n, 0.3, f32(i) * 13.0 + 1.0);                                       // Krater der Live-Seite (Höhe + Gradient auf der Kugel)
          let g = kr.yzw * REL_E; let nk = normalize(n - (g - dot(g, n) * n) * 6.0);              // Kratersteigung (×6: bei Mondgröße sonst kaum sichtbar)
          let mu0 = max(dot(nk, sun), 0.0); let mu = max(dot(nk, -rd), 1e-3);
          let alb = mondFarbe(i, n) * (1.0 + 0.25 * clamp(kr.x, -1.0, 1.0));
          var lit = 1.0; if (planetSchatten(hp, sun, rp)) { lit = 0.0; }
          Lop = alb * E * ph * 2.0 * mu0 / (mu0 + mu) * lit;                                     // Lommel–Seeliger wie v2
        }
      }
    }
  }
  var Lr = vec3<f32>(0.0); var Tr = 1.0;
  if (P[15].x > 0.5) {
    let H = P[15].y * 0.0 + P[15].z;                                                              // halbe Ringdicke (Szene)
    let Rout = P[18].z * rp;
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
          var lit = exp(-st * dz); if (planetSchatten(p, sun, rp)) { lit *= 0.08; }   // Schatten des Planeten: 8 % Restlicht wie in der Live-Seite (hook_ringe)
          Lr += Tr * (1.0 - a) * P[19].xyz * (0.2 + 1.1 * pow(dens / max(P[18].w, 1e-3), 2.0)) * P[16].w * ph * E * lit;   // dichter = heller (Kontrast der Ringfäden, Gestaltung)
          Tr *= a; if (Tr < 0.003) { break; }
        }
        t += h;
      }
    }
  }
  return Lr + Tr * Lop;
}
`;
