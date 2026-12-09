// Block Licht-Cache (v3): das Licht der Haut wird mit dem Original-Rechenweg (trace aus licht.js, Monte Carlo) EINMAL je Hautpunkt in eine Karte gerechnet
// und beim Zeichnen nur nachgeschlagen. Kamera drehen, zoomen oder Belichtung ändern rechnet das Licht nicht neu (wie ein gebackenes Lichtfeld in EEVEE/Unreal/Unity).
// Grundlage: Die Haut ist exakt eine Höhenkarte r(n) (Dichte-Schwelle |n ⊙ (1−f+f·C)| ≤ (1−t)/|p|, siehe schnell.js); bei Anisotropie 0 und dichter Haut hängt das
// zurückgeworfene Licht nur vom Hautpunkt ab (erster Streupunkt), nicht von der Kamera. Gespeichert wird nur der Helligkeitsfaktor (ohne Albedo), die Farbe kommt beim Zeichnen
// aus dem Foto in voller Auflösung (die Karte darf gröber sein als das Foto). Dunst vor der Haut: wie v2 (5 feste Schritte).
import { WGSL_SCHNELL_KERN } from './schnell.js';

const TEILE = WGSL_SCHNELL_KERN.split('@compute');
const HELFER = TEILE[0];
const NEU = /* wgsl */`// ---------- Licht der Haut: aus der Karte ----------
  var Ls = vec3<f32>(0.0);
  if (hit) { let n = normalize(ro + rd * th); Ls = albedoAt(n) * cacheShade(n); }

  `;
const ZEIGE = ('@compute' + TEILE[1]).replace('fn main(', 'fn zeige(').replace(/\/\/ -+ Licht der Haut -+[\s\S]*?(?=\/\/ -+ Dunst vor)/, NEU);

export const WGSL_CACHE_KERN = HELFER + /* wgsl */`
@group(0) @binding(4) var<storage, read_write> bake: array<vec2<f32>>;   // je Kartentexel: (Summe Helligkeitsfaktor, Gewicht)
const LUM = vec3<f32>(0.2126, 0.7152, 0.0722);
fn albedoAt(n: vec3<f32>) -> vec3<f32> {   // Farbe wie medium(): Foto → Hue/Saturation/Value
  var hsv = rgb2hsv(farbeL(n, 0.0));
  hsv.x = fract(hsv.x + P[7].x + 0.5); hsv.y = clamp(hsv.y * P[7].y, 0.0, 1.0); hsv.z = hsv.z * P[7].z;
  return clamp(hsv2rgb(hsv), vec3<f32>(0.0), vec3<f32>(1.0));
}
fn cacheShade(n: vec3<f32>) -> f32 {   // bilinear, Länge umlaufend (gleiche Kugelkoordinaten wie texSphere)
  let cw = i32(P[13].y); let ch = i32(P[13].z);
  let lam = select(atan2(n.x, n.y), 0.0, abs(n.x) + abs(n.y) == 0.0);
  let u = 0.5 - lam / (2.0 * PI); let v = acos(clamp(n.z, -1.0, 1.0)) / PI;
  let fx = u * f32(cw) - 0.5; let fy = v * f32(ch) - 0.5;
  let x0 = i32(floor(fx)); let y0 = i32(floor(fy)); let wx = fx - floor(fx); let wy = fy - floor(fy);
  var s = 0.0; var w = 0.0;
  for (var j = 0; j < 2; j++) { for (var i = 0; i < 2; i++) {
    let x = ((x0 + i) % cw + cw) % cw; let y = clamp(y0 + j, 0, ch - 1);
    let k = select(1.0 - wx, wx, i == 1) * select(1.0 - wy, wy, j == 1);
    let t = bake[y * cw + x]; let ok = t.y > 0.0; s += k * select(0.0, t.x / t.y, ok); w += k * select(0.0, 1.0, ok);
  } }
  return select(0.0, s / w, w > 0.0);
}

@compute @workgroup_size(8, 8, 1)
fn bakeKern(@builtin(global_invocation_id) gid: vec3<u32>) {
  let cw = u32(P[13].y); let ch = u32(P[13].z);
  let row = u32(P[12].y) + gid.y;
  if (gid.x >= cw || gid.y >= u32(P[12].z) || row >= ch) { return; }
  if (gid.x == 0xffffffu) { acc[0] = vec4<f32>(0.0); }
  let u = (f32(gid.x) + 0.5) / f32(cw); let v = (f32(row) + 0.5) / f32(ch);
  let lam = (0.5 - u) * 2.0 * PI; let pol = v * PI;
  let n = vec3<f32>(sin(pol) * sin(lam), sin(pol) * cos(lam), cos(pol));
  let r = hautR(n, 0.0);
  var rng = pcg(gid.x + row * cw + u32(P[0].z) * 9781u + 1u);
  let sun = normalize(toObj(P[5].xyz));
  let L = trace(n * (r + 2.0), -n, sun, &rng);                      // Licht, das die Haut in Richtung ihrer Normalen zurückwirft
  let shade = dot(L, LUM) / max(dot(albedoAt(n), LUM), 0.02);
  let i = row * cw + gid.x;
  let alt = bake[i];
  bake[i] = vec2<f32>(alt.x * P[13].x + shade, alt.y * P[13].x + 1.0);
}
` + ZEIGE.replace(/@compute\s+@workgroup_size\(8, 8, 1\)\s*\nfn zeige/, '@compute @workgroup_size(8, 8, 1)\nfn zeige');
