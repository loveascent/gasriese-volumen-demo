// Block HDR: Akkumulationspuffer (Summe der Samples) → Mittelwert × Belichtung → HDR-Textur. Optional Sternenhimmel hinter der Atmosphäre.
// Nur Kino-Zusatz, nicht Teil des Verfahrens (im Tutorial: World-Stärke 0 = schwarz). Schalter Q[1].z.
export const WGSL_HDR = /* wgsl */`
@group(0) @binding(2) var<storage, read> acc: array<vec4<f32>>;
@group(0) @binding(3) var hdr: texture_storage_2d<rgba16float, write>;

fn h1(p: vec3<f32>) -> f32 { return fract(sin(dot(p, vec3<f32>(127.1, 311.7, 74.7))) * 43758.5453); }

// Sterne: Raster über der Blickrichtung, je Zelle höchstens ein Stern, Größe ≈ Pixelwinkel
fn sterne(rd: vec3<f32>, pixWinkel: f32) -> vec3<f32> {
  var s = vec3<f32>(0.0);
  for (var lage = 0; lage < 2; lage++) {
    let S = select(70.0, 190.0, lage == 1);
    let p = rd * S;
    let id = floor(p);
    let h = h1(id + f32(lage) * 17.0);
    if (h < 0.07) {
      let c = id + vec3<f32>(h1(id + 3.1), h1(id + 7.7), h1(id + 11.3));
      let d = length(p - c);
      let r = max(S * pixWinkel * 0.6, 1e-4);
      let hell = pow(h1(id + 5.5), 5.0) * 1.6 + 0.06;
      let farbe = mix(vec3<f32>(1.0, 0.82, 0.62), vec3<f32>(0.7, 0.82, 1.0), h1(id + 9.9));
      s += farbe * hell * exp(-(d * d) / (r * r));
    }
  }
  return s * Q[1].z;
}

fn lies(bx: i32, by: i32, bi: i32, Wi: i32, Hi: i32) -> vec3<f32> {
  let x = clamp(bx * bi + bi / 2, 0, Wi - 1); let y = clamp(by * bi + bi / 2, 0, Hi - 1);
  let a = acc[u32(y * Wi + x)];
  return a.rgb / max(abs(a.w), 1.0);
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let W = u32(P[0].x); let H = u32(P[0].y);
  if (gid.x >= W || gid.y >= H) { return; }
  let a = acc[gid.y * W + gid.x];
  var lin = a.rgb / max(abs(a.w), 1.0);
  let bl = P[12].w;
  if (a.w < 0.0 && bl > 1.5) {
    // Vorschau-Pixel: bilinear zwischen den Blockmitten (glatt statt Kacheln)
    let bi = i32(bl); let Wi = i32(W); let Hi = i32(H);
    let g = (vec2<f32>(f32(gid.x), f32(gid.y)) + 0.5) / bl - 0.5;
    let i0 = vec2<i32>(floor(g)); let f = g - floor(g);
    lin = mix(mix(lies(i0.x, i0.y, bi, Wi, Hi), lies(i0.x + 1, i0.y, bi, Wi, Hi), f.x), mix(lies(i0.x, i0.y + 1, bi, Wi, Hi), lies(i0.x + 1, i0.y + 1, bi, Wi, Hi), f.x), f.y);
  }
  if (Q[1].z > 0.0 && P[17].x < 0.5) {   // eigene Sterne nur ohne den Himmel der Live-Seite (der bringt seine mit)
    let aspect = P[0].x / P[0].y;
    let ndc = ((vec2<f32>(f32(gid.x), f32(gid.y)) + 0.5) / vec2<f32>(P[0].x, P[0].y) * 2.0 - 1.0) * vec2<f32>(1.0, -1.0);
    let rd = normalize(P[4].xyz + (P[2].xyz * (ndc.x * aspect) + P[3].xyz * ndc.y) * P[1].w);
    // Strahl gegen die Atmosphärenkugel (Radius R): außerhalb ist sie leer, dort gehören Sterne hin
    let ro = P[1].xyz; let R = P[6].x;
    let b = dot(ro, rd); let c = dot(ro, ro) - R * R;
    if (b * b - c < 0.0 || b > 0.0) { lin += sterne(rd, 2.0 * P[1].w / P[0].y); }
  }
  textureStore(hdr, vec2<i32>(i32(gid.x), i32(gid.y)), vec4<f32>(lin * P[11].x, 1.0));
}
`;
