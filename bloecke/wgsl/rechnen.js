// Block Rechnen: Compute-Kernel. Drei Betriebsarten (P[12].x): 0 = Vorschau (grobe Blöcke, ganzes Bild, schnell), 1 = Verfeinern erste Runde (überschreibt), 2 = Verfeinern weitere Runden (addiert).
// Verfeinern rechnet je Aufruf nur Zeilen row0 … row0+rows (P[12].y/.z), damit ein Bild nie länger als das Zeitbudget braucht (gleichmäßig 50–60 fps auf jeder GPU).
// acc.w: >0 = Anzahl verfeinerter Samples, <0 = Vorschauwert (−Samples), wird in hdr.js ausgewertet.
export const WGSL_RECHNEN_KERN = /* wgsl */`
@group(0) @binding(4) var skyTex: texture_2d_array<f32>;   // Himmel der Live-Seite (procedural-planets src/sky): Milchstraße + Sterne
// Himmel in Blickrichtung rdW (Welt); Drehung P[17].y um z, Neigung P[17].z um x; P[17].x = Kartengröße (0 = aus), .w Milchstraße, P[18].x Sterne
fn himmelFarbe(rdW: vec3<f32>) -> vec3<f32> {
  if (P[17].x < 0.5) { return vec3<f32>(0.0); }
  let c = cos(P[17].y); let s = sin(P[17].y);
  let d1 = vec3<f32>(c * rdW.x + s * rdW.y, -s * rdW.x + c * rdW.y, rdW.z);
  let c2 = cos(P[17].z); let s2 = sin(P[17].z);
  let d = vec3<f32>(d1.x, c2 * d1.y - s2 * d1.z, s2 * d1.y + c2 * d1.z);
  return skyColor(skyTex, smp, d, 2.0 * P[1].w / P[0].y, P[17].x, P[17].w, P[18].x);
}
fn schaetze(pix: vec2<f32>, skala: f32, spp: u32, rng: ptr<function, u32>) -> vec3<f32> {
  let aspect = P[0].x / P[0].y;
  let sun = normalize(toObj(P[5].xyz));
  let ro = toObj(P[1].xyz);
  var sum = vec3<f32>(0.0);
  for (var s = 0u; s < spp; s++) {
    let jit = vec2<f32>(rnd(rng), rnd(rng));
    let ndc = ((pix + jit * skala) / vec2<f32>(P[0].x, P[0].y) * 2.0 - 1.0) * vec2<f32>(1.0, -1.0);
    let rdW = normalize(P[4].xyz + (P[2].xyz * (ndc.x * aspect) + P[3].xyz * ndc.y) * P[1].w);
    let rdO = toObj(rdW);
    var tiefe = 1e30;
    var Tpl = 1.0;
    let Lpl = traceD(ro, rdO, sun, rng, &tiefe, &Tpl);
    sum += saturnKomposit(ro, rdO, sun, rng, Lpl, tiefe, himmelFarbe(rdW) * Tpl);
  }
  return sum;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = u32(P[0].x); let H = u32(P[0].y);
  let modus = u32(P[12].x); let row0 = u32(P[12].y); let rows = u32(P[12].z); let b = max(u32(P[12].w), 1u);
  let spp = max(u32(P[0].w), 1u);
  if (modus == 0u) {
    let x0 = gid.x * b; let y0 = gid.y * b;
    if (x0 >= W || y0 >= H) { return; }
    var rng = pcg(gid.x + gid.y * 4099u + u32(P[0].z) * 9781u + 1u);
    let sum = schaetze(vec2<f32>(f32(x0), f32(y0)), f32(b), spp, &rng);
    for (var j = 0u; j < b; j++) {
      for (var i = 0u; i < b; i++) {
        let x = x0 + i; let y = y0 + j;
        if (x < W && y < H) { acc[y * W + x] = vec4<f32>(sum, -f32(spp)); }
      }
    }
    return;
  }
  if (gid.y >= rows) { return; }
  let y = row0 + gid.y;
  if (gid.x >= W || y >= H) { return; }
  var rng = pcg(gid.x + y * W + u32(P[0].z) * 9781u + 1u);
  let sum = schaetze(vec2<f32>(f32(gid.x), f32(y)), 1.0, spp, &rng);
  let i = y * W + gid.x;
  if (modus == 1u) { acc[i] = vec4<f32>(sum, f32(spp)); } else { acc[i] = acc[i] * P[13].x + vec4<f32>(sum, f32(spp)); }
}
`;
