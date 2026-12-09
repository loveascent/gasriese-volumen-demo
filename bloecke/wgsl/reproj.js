// Block Verlauf: Zwischenspeicher beim Kamerazug. Statt bei jeder Bewegung von vorn zu beginnen, wird das vorige Bild umgerechnet:
// Strahl dieses Pixels → Punkt auf der mittleren Haut (Ersatzkugel) → Position in der vorigen Kamera → dortigen Mittelwert übernehmen, Gewicht auf K Samples gekappt,
// damit neue Samples die Abweichung schnell überschreiben. Verfahren: zeitliche Wiederverwendung per Reprojektion (z. B. Karis 2014, „High Quality Temporal Supersampling“).
// V = vorige Kamera in derselben Belegung wie P[1..4]: V[0] = Ort + tan(Bildwinkel/2), V[1] = rechts, V[2] = oben, V[3] = vorwärts. V[4].x = K.
export const WGSL_REPROJ = /* wgsl */`
@group(0) @binding(1) var<storage, read_write> acc: array<vec4<f32>>;
@group(0) @binding(2) var<uniform> V: array<vec4<f32>, 5>;
@group(0) @binding(3) var<storage, read> alt: array<vec4<f32>>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = u32(P[0].x); let H = u32(P[0].y);
  if (gid.x >= W || gid.y >= H) { return; }
  let aspect = P[0].x / P[0].y;
  let ndc = ((vec2<f32>(gid.xy) + 0.5) / vec2<f32>(P[0].x, P[0].y) * 2.0 - 1.0) * vec2<f32>(1.0, -1.0);
  let ro = P[1].xyz;
  let rd = normalize(P[4].xyz + (P[2].xyz * (ndc.x * aspect) + P[3].xyz * ndc.y) * P[1].w);
  let R = P[6].x;
  let rm = 0.5 * R * (1.0 - P[6].y) * (1.0 + 1.0 / max(1.0 - P[6].z, 0.05));   // mittlere Haut
  let b = dot(ro, rd); let c0 = dot(ro, ro);
  var hit = vec3<f32>(0.0); var ok = false;
  for (var k = 0; k < 2; k++) {
    let r = select(rm, R, k == 1);
    let disc = b * b - c0 + r * r;
    if (!ok && disc > 0.0) { let t = -b - sqrt(disc); if (t > 0.0) { hit = ro + rd * t; ok = true; } }
  }
  var o = vec4<f32>(0.0);
  if (ok) {
    let q = hit - V[0].xyz;
    let z = dot(q, V[3].xyz);
    if (z > 1.0) {
      let nx = dot(q, V[1].xyz) / (z * V[0].w * aspect);
      let ny = dot(q, V[2].xyz) / (z * V[0].w);
      let fx = (nx * 0.5 + 0.5) * P[0].x; let fy = (1.0 - ny) * 0.5 * P[0].y;
      if (fx >= 0.0 && fy >= 0.0 && fx < P[0].x && fy < P[0].y) {
        let a = alt[u32(fy) * W + u32(fx)];
        let w = min(abs(a.w), V[4].x);
        if (w > 0.0) { o = vec4<f32>(a.rgb / abs(a.w) * w, w); }
      }
    }
  }
  acc[gid.y * W + gid.x] = o;
}
`;
