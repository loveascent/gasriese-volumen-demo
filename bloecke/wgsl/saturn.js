// Block Saturn: Ringe (dünne Scheibe als Volumen, Dichte-Rauschen = gleiche „Flauschigkeit“ wie die Wolken) und die sieben großen Monde, alles aus Code, ohne Bild.
// Maßstab: Planetenradius der Szene rp = R·(1−t) entspricht 60 268 km (Saturn-Äquatorradius); alle Radien/Bahnen in km × (rp / 60 268).
// Quellen:
//  · Ringgrenzen, optische Tiefe τ, Albedo: NASA NSSDC „Saturnian Rings Fact Sheet“ (nssdc.gsfc.nasa.gov/planetary/factsheet/satringfact.html):
//    C 74 658–91 975 km (τ 0,05–0,35; A 0,12–0,30), B 91 975–117 507 (τ 0,4–2,5; 0,4–0,6), Cassini-Teilung bis 122 340 (τ 0–0,1; 0,2–0,4),
//    A 122 340–136 780 (τ 0,4–1,0; 0,4–0,6), Encke-Spalt ab 133 410, Keeler-Spalt ab 136 487, F-Ring ab 139 826 (τ 0,1; 0,6).
//  · Mond-Radien (Mittel der drei Achsen) und visuelle Albedo: NASA NSSDC „Saturnian Satellite Fact Sheet“ (saturniansatfact.html).
//  · Bahnhalbachsen a, Umlaufzeiten P und Anfangsphase (mittlere Länge = Knoten + Perizentrum + mittlere Anomalie, Epoche J2000 = 2000-01-01.5):
//    NASA/JPL SSD „Planetary Satellite Mean Elements“ (ssd.jpl.nasa.gov/sats/elem/, Satz SAT441). Bahnen kreisförmig in der Äquatorebene (Exzentrizität ≤ 0,03, Neigung ≈ 0 außer Iapetus 7,6°: nicht abgebildet).
//  · Streuung der dünnen Scheibe: Einfachstreuung der planparallelen Schicht (Chandrasekhar 1960); Schatten des Planeten als Zylinder.
//  · NICHT aus den Quellen (Gestaltung): Breite Encke-Spalt 325 km, Keeler-Spalt 35 km, F-Ring 100 km, Verlauf von τ im B-Ring, Feinstreifen (Rauschen), Farbtöne (nach dem Foto des Auftraggebers).
export const WGSL_SATURN = /* wgsl */`
const RS_KM = 60268.0;
fn ringHash(x: f32) -> f32 { return fract(sin(x * 127.1) * 43758.5453); }
fn ringNoise1(x: f32) -> f32 { let i = floor(x); let f = fract(x); let u = f * f * (3.0 - 2.0 * f); return mix(ringHash(i), ringHash(i + 1.0), u); }
// Optische Tiefe τ(r) (senkrecht durch die Ringebene), r in km
fn ringTau(r: f32) -> f32 {
  var tau = 0.0;
  if (r > 74658.0 && r < 91975.0) { tau = 0.2; }                                                  // C-Ring (0,05–0,35)
  else if (r >= 91975.0 && r < 117507.0) { let u = (r - 91975.0) / (117507.0 - 91975.0); tau = 0.4 + 2.1 * sin(3.14159 * pow(u, 0.8)); }   // B-Ring 0,4–2,5
  else if (r >= 117507.0 && r < 122340.0) { tau = 0.07; }                                        // Cassini-Teilung (0–0,1)
  else if (r >= 122340.0 && r < 136780.0) { tau = 0.7; }                                         // A-Ring (0,4–1,0)
  else if (r >= 139826.0 && r < 139926.0) { tau = 0.1; }                                         // F-Ring
  if (r >= 133410.0 && r < 133735.0) { tau = 0.0; }                                              // Encke-Spalt
  if (r >= 136487.0 && r < 136522.0) { tau = 0.0; }                                              // Keeler-Spalt
  return tau;
}
// Farbton × Albedo (Einzelstreualbedo) je Ring, Tönung nach dem Foto
fn ringAlbedo(r: f32) -> vec3<f32> {
  if (r < 91975.0) { return vec3<f32>(0.14, 0.14, 0.17); }                                       // C: dunkel, 0,12–0,30
  if (r < 117507.0) { return vec3<f32>(0.95, 0.90, 0.92); }                                      // B: hell, 0,4–0,6
  if (r < 122340.0) { return vec3<f32>(0.10, 0.09, 0.09); }                                      // Cassini 0,2–0,4
  return vec3<f32>(0.42, 0.33, 0.34);                                                            // A 0,4–0,6
}
// Feinstruktur: Ringlets als Rauschen über dem Radius (Gestaltung)
fn ringFein(r: f32) -> f32 { return clamp(0.25 + 1.5 * (0.45 * ringNoise1(r / 140.0) + 0.3 * ringNoise1(r / 31.0 + 7.0) + 0.17 * ringNoise1(r / 9.0 + 3.0) + 0.08 * ringNoise1(r / 2.5 + 5.0)), 0.0, 2.0); }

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
  let rp = P[6].x * (1.0 - P[6].y); let s = rp / RS_KM;
  let r = length(q.xy) / s;
  return ringTau(r) * ringFein(r) * P[15].w / abs(sun.z);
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
fn saturnKomposit(ro: vec3<f32>, rd: vec3<f32>, sun: vec3<f32>, rng: ptr<function, u32>, Lp: vec3<f32>, tiefe: f32) -> vec3<f32> {
  if (P[15].x < 0.5 && P[15].y < 0.5) { return Lp; }
  let rp = P[6].x * (1.0 - P[6].y); let s = rp / RS_KM;
  let E = P[5].w; let cosS = dot(-sun, rd); let ph = hg(cosS, P[8].w);
  // undurchsichtig: Planetenkugel und Monde
  var tOp = tiefe; var Lop = Lp;   // Planet: Tiefe der undurchsichtigen Haut aus dem Volumen selbst (kein Kugel-Ersatz)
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
    let Rout = 139926.0 * s; let Rin = 74658.0 * s;
    var t0 = 0.0; var t1 = tOp;
    if (abs(rd.z) > 1e-6) { let ta = (-H - ro.z) / rd.z; let tb = (H - ro.z) / rd.z; t0 = max(t0, min(ta, tb)); t1 = min(t1, max(ta, tb)); }
    else if (abs(ro.z) > H) { t1 = -1.0; }
    let a2 = dot(rd.xy, rd.xy); let b2 = dot(ro.xy, rd.xy); let c2 = dot(ro.xy, ro.xy) - Rout * Rout;
    if (a2 > 1e-8) { let d2 = b2 * b2 - a2 * c2; if (d2 < 0.0) { t1 = -1.0; } else { t0 = max(t0, (-b2 - sqrt(d2)) / a2); t1 = min(t1, (-b2 + sqrt(d2)) / a2); } }
    else if (c2 > 0.0) { t1 = -1.0; }
    if (t1 > t0) {
      let N = 48; let h = (t1 - t0) / f32(N); var t = t0 + rnd(rng) * h;
      for (var k = 0; k < N; k++) {
        let p = ro + rd * t; let rkm = length(p.xy) / s;
        if (rkm > 74658.0) {
          let tau = ringTau(rkm) * ringFein(rkm) * P[15].w;
          if (tau > 0.0) {
            let fl = clamp(2.0 * fbm(vec3<f32>(rkm / 250.0, atan2(p.y, p.x) * 2.0, p.z * P[16].z * 3.0), 3.0), 0.0, 2.5);                              // Flauschigkeit: gleiche Rausch-Dichte wie die Wolken
            let st = tau / (2.0 * H) * fl; let a = exp(-st * h);
            let dz = select(p.z + H, H - p.z, sun.z > 0.0) / max(abs(sun.z), 0.02);
            var lit = exp(-st * dz); if (planetSchatten(p, sun, rp)) { lit = 0.0; }
            let streifen = clamp(0.1 + 0.95 * ringFein(rkm) * ringFein(rkm * 1.7 + 311.0), 0.1, 1.9);   // Helligkeitsstreifen (Gestaltung; τ allein sättigt im B-Ring)
            Lr += Tr * (1.0 - a) * ringAlbedo(rkm) * streifen * P[16].w * ph * E * lit;
            Tr *= a; if (Tr < 0.003) { break; }
          }
        }
        t += h;
      }
    }
  }
  return Lr + Tr * Lop;
}
`;
