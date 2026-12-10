// Block Licht: Objekt-Drehung, Begrenzungskugel, Sonnen-Transmittanz, Henyey-Greenstein, Einfachstreuung (trace).
export const WGSL_LICHT = /* wgsl */`
fn toObj(v: vec3<f32>) -> vec3<f32> { let c = cos(P[4].w); let s = sin(P[4].w); return vec3<f32>(c * v.x + s * v.y, -s * v.x + c * v.y, v.z); }

fn boundR() -> f32 {
  let R = P[6].x; let f = P[6].z; let t = P[6].y;
  let rmax = select(1.7321, max(1.0, select(1.0 - t, 1.0, P[11].w > 0.5) / max(1.0 - f, 0.05)), P[6].w < 0.5);
  return min(1.7321 * R, R * rmax);
}

// Optische Tiefe zur Sonne τ = ∫σ_t ds (Transmittanz = exp(−τ)) entlang der Sonnenrichtung (Cycles: Schattenstrahl)
fn sunTau(p: vec3<f32>, sun: vec3<f32>, rng: ptr<function, u32>) -> f32 {
  let Rb = boundR();
  let b = dot(p, sun); let c = dot(p, p) - Rb * Rb;
  let te = -b + sqrt(max(b * b - c, 0.0));
  let rt = ringSunTau(p, sun);   // Saturn-Ringe (0 wenn aus)
  if (te <= 0.0) { return rt; }
  let hs = max(P[7].w * 2.0, te / (0.5 * P[14].x));
  var t = rnd(rng) * hs; var tau = rt;
  for (var i = 0; i < i32(P[14].x); i++) {
    if (t >= te) { break; }
    tau += medium(p + sun * t).st * hs;
    if (tau > 12.0) { return 12.0; }
    t += hs;
  }
  return tau;
}

fn hg(cosT: f32, g: f32) -> f32 {                                       // Henyey-Greenstein, Principled Volume „Anisotropy“
  let d = 1.0 + g * g - 2.0 * g * cosT;
  return (1.0 - g * g) / (4.0 * PI * pow(max(d, 1e-4), 1.5));
}

// Einfachstreuung (Cycles-Standard: Volume Bounces = 0 → nur direktes Sonnenlicht)
// L = ∫ T(0,t) · σ_s(t) · f_HG(θ) · E_sonne · T_sonne(t) dt
fn trace(ro: vec3<f32>, rd: vec3<f32>, sun: vec3<f32>, rng: ptr<function, u32>) -> vec3<f32> { var d = 1e30; var T = 1.0; return traceD(ro, rd, sun, rng, &d, &T); }
// wie trace, liefert zusätzlich die Tiefe, ab der die Haut undurchsichtig wird (T < 0,5; 1e30 = nie) und die Rest-Transmittanz Tend (für den Himmel dahinter)
fn traceD(ro: vec3<f32>, rd: vec3<f32>, sun: vec3<f32>, rng: ptr<function, u32>, tiefe: ptr<function, f32>, Tend: ptr<function, f32>) -> vec3<f32> {
  *Tend = 1.0;
  let Rb = boundR();
  let b = dot(ro, rd); let c = dot(ro, ro) - Rb * Rb; let disc = b * b - c;
  if (disc < 0.0) { return vec3<f32>(0.0); }
  let sq = sqrt(disc); let t0 = max(-b - sq, 0.0); let t1 = -b + sq;
  if (t1 <= 0.0) { return vec3<f32>(0.0); }
  let h = max(P[7].w, (t1 - t0) / P[9].w);
  var t = t0 + rnd(rng) * h;
  var T = 1.0; var L = vec3<f32>(0.0);
  let cosS = dot(-sun, rd);
  let okt = i32(P[11].y);
  for (var i = 0; i < 4096; i++) {
    if (t >= t1) { break; }
    let p = ro + rd * t;
    let m = medium(p);
    if (m.st > 0.0) {
      let a = exp(-m.st * h);
      // Mehrfachstreuung nach Wrenninge u. a. 2013 („Art-directable Multiple Volumetric Scattering“): Summe aus Oktaven mit a^i, b^i, c^i
      // (Streuanteil, Extinktion, Anisotropie je Oktave), a = b = c = 0,5 als Vorgabe. okt = 1 ist exakt die Einfachstreuung der Demo.
      let tau = sunTau(p, sun, rng);
      var ls = 0.0; var oa = 1.0; var ob = 1.0; var oc = 1.0;
      for (var o = 0; o < okt; o++) { ls += oa * hg(cosS, P[8].w * oc) * exp(-ob * tau); oa *= 0.5; ob *= 0.5; oc *= 0.5; }
      L += T * (1.0 - a) / m.st * m.ss * (ls * P[5].w);
      T *= a;
      if (T < 0.5 && *tiefe > 1e29) { *tiefe = t; }
      if (T < 0.003) { break; }
    }
    t += h;
  }
  *Tend = T;
  return L;
}
`;
