// Himmel der Live-Seite (Milchstraße als Würfelkarte + Sterne): unveränderter Auszug aus dem Bundle der Live-Seite
// (procedural-planets src/sky/*: sky_common/sky_gen/sky_draw/sky_mip.wgsl + Klasse Sky). Nichts davon ist neu geschrieben.
// Simplexrauschen: Ashima Arts / Stefan Gustavson (MIT), Hash without Sine: David Hoskins (MIT).
const common = "// Gemeinsamer Sternenhimmel aller Planeten-Seiten (Milchstraße als Würfelkarte + Sterne).\r\n// Eigene Präfixe (sky_…), damit das Modul in jeden Shader passt, ohne Namen zu kollidieren.\r\n// Simplexrauschen: Ashima Arts / Stefan Gustavson (MIT), Hash without Sine: David Hoskins (MIT).\r\nconst SKY_QPI = 0.785398163397;\r\nstruct SkyBasis { ex: vec3f, ey: vec3f, em: vec3f }\r\nfn sky_basis(f: i32) -> SkyBasis {\r\n  switch f {\r\n    case 0: { return SkyBasis(vec3f(0.0, 0.0, -1.0), vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0)); }\r\n    case 1: { return SkyBasis(vec3f(0.0, 0.0, 1.0), vec3f(0.0, 1.0, 0.0), vec3f(-1.0, 0.0, 0.0)); }\r\n    case 2: { return SkyBasis(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 0.0, -1.0), vec3f(0.0, 1.0, 0.0)); }\r\n    case 3: { return SkyBasis(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 0.0, 1.0), vec3f(0.0, -1.0, 0.0)); }\r\n    case 4: { return SkyBasis(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0)); }\r\n    default: { return SkyBasis(vec3f(-1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, -1.0)); }\r\n  }\r\n}\r\nfn sky_face(d: vec3f) -> i32 {\r\n  let a = abs(d);\r\n  if (a.x >= a.y && a.x >= a.z) { return select(1, 0, d.x > 0.0); }\r\n  if (a.y >= a.z) { return select(3, 2, d.y > 0.0); }\r\n  return select(5, 4, d.z > 0.0);\r\n}\r\nfn sky_dir(f: i32, uv: vec2f) -> vec3f {\r\n  let B = sky_basis(f);\r\n  let st = tan((uv * 2.0 - 1.0) * SKY_QPI);\r\n  return normalize(B.em + st.x * B.ex + st.y * B.ey);\r\n}\r\n// Richtung -> (Seite, uv in 0..1)\r\nfn sky_uv(d: vec3f, f: i32) -> vec2f {\r\n  let B = sky_basis(f);\r\n  let m = dot(d, B.em);\r\n  return atan(vec2f(dot(d, B.ex), dot(d, B.ey)) / m) / SKY_QPI * 0.5 + 0.5;\r\n}\r\nfn sky_hash33(q: vec3f) -> vec3f { var p3 = fract(q * vec3f(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }\r\nfn sky_hash13(q: vec3f) -> f32 { var p3 = fract(q * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }\r\n";
const gen = "// Milchstraße erzeugen: Scheibe, Kern (Bulge), Staubbahnen, rote H-alpha-Wolken; Alpha = Sterndichte.\r\nstruct SkyJob { a: vec4f, b: vec4f, c: vec4f, d: vec4f, e: vec4f, f: vec4f, g: vec4f, h: vec4f }\r\n@group(0) @binding(0) var<uniform> J: SkyJob;\r\n@group(0) @binding(1) var dst: texture_storage_2d_array<rgba16float, write>;\r\nfn sky_m289v3(x: vec3f) -> vec3f { return x - floor(x * (1.0 / 289.0)) * 289.0; }\r\nfn sky_m289v4(x: vec4f) -> vec4f { return x - floor(x * (1.0 / 289.0)) * 289.0; }\r\nfn sky_perm(x: vec4f) -> vec4f { return sky_m289v4(((x * 34.0) + 10.0) * x); }\r\nfn sky_snoise(v: vec3f) -> f32 {\r\n  let C = vec2f(1.0 / 6.0, 1.0 / 3.0);\r\n  let D = vec4f(0.0, 0.5, 1.0, 2.0);\r\n  var i = floor(v + dot(v, C.yyy));\r\n  let x0 = v - i + dot(i, C.xxx);\r\n  let g = step(x0.yzx, x0.xyz);\r\n  let l = 1.0 - g;\r\n  let i1 = min(g.xyz, l.zxy);\r\n  let i2 = max(g.xyz, l.zxy);\r\n  let x1 = x0 - i1 + C.xxx;\r\n  let x2 = x0 - i2 + C.yyy;\r\n  let x3 = x0 - D.yyy;\r\n  i = sky_m289v3(i);\r\n  let p = sky_perm(sky_perm(sky_perm(i.z + vec4f(0.0, i1.z, i2.z, 1.0)) + i.y + vec4f(0.0, i1.y, i2.y, 1.0)) + i.x + vec4f(0.0, i1.x, i2.x, 1.0));\r\n  let ns = 0.142857142857 * D.wyz - D.xzx;\r\n  let j = p - 49.0 * floor(p * ns.z * ns.z);\r\n  let x_ = floor(j * ns.z);\r\n  let y_ = floor(j - 7.0 * x_);\r\n  let x = x_ * ns.x + ns.yyyy;\r\n  let y = y_ * ns.x + ns.yyyy;\r\n  let h = 1.0 - abs(x) - abs(y);\r\n  let b0 = vec4f(x.xy, y.xy);\r\n  let b1 = vec4f(x.zw, y.zw);\r\n  let s0 = floor(b0) * 2.0 + 1.0;\r\n  let s1 = floor(b1) * 2.0 + 1.0;\r\n  let sh = -step(h, vec4f(0.0));\r\n  let a0 = b0.xzyw + s0.xzyw * sh.xxyy;\r\n  let a1 = b1.xzyw + s1.xzyw * sh.zzww;\r\n  let p0 = normalize(vec3f(a0.xy, h.x));\r\n  let p1 = normalize(vec3f(a0.zw, h.y));\r\n  let p2 = normalize(vec3f(a1.xy, h.z));\r\n  let p3 = normalize(vec3f(a1.zw, h.w));\r\n  let m = max(0.5 - vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), vec4f(0.0));\r\n  let m4 = m * m * m * m;\r\n  return 105.0 * dot(m4, vec4f(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));\r\n}\r\nfn sky_fbm(p0: vec3f, oct: i32) -> f32 {\r\n  var n = 0.0;\r\n  var a = 0.5;\r\n  var p = p0;\r\n  for (var i = 0; i < 12; i++) { if (i >= oct) { break; } n += a * sky_snoise(p); p = p * 2.02 + vec3f(1.7, 9.2, 3.1); a *= 0.5; }\r\n  return n;\r\n}\r\nfn sky_sq(x: f32) -> f32 { return x * x; }\r\n// a = (Seed, Helligkeit, Bandbreite, Kern), b = Pol, c = Kernrichtung, d = (Tönung, Staub, H-alpha)\r\n// h = (Kachel-Anfang x, y, Seite, N), g = Kachel-Ende\r\n@compute @workgroup_size(8, 8)\r\nfn skyGen(@builtin(global_invocation_id) gid: vec3u) {\r\n  let px = vec2f(gid.xy) + J.h.xy;\r\n  if (px.x >= J.g.x || px.y >= J.g.y) { return; }\r\n  let seed = J.a.x;\r\n  let face = i32(J.h.z);\r\n  let d = sky_dir(face, px / (J.h.w - 1.0));\r\n  let pole = J.b.xyz;\r\n  let core = J.c.xyz;\r\n  // galaktische Breite, leicht verbogen, damit das Band nicht wie mit dem Lineal gezogen aussieht\r\n  let warp = sky_fbm(d * 2.2 + seed, 4) * 0.07;\r\n  let b = asin(clamp(dot(d, pole), -1.0, 1.0)) + warp;\r\n  let toCore = acos(clamp(dot(d, core), -1.0, 1.0));\r\n  let wd = J.a.z;\r\n  let disk = exp(-sky_sq(b / (0.16 * wd)));\r\n  let thin = exp(-sky_sq(b / (0.045 * wd)));\r\n  let bulge = exp(-sky_sq(toCore / 0.42)) * exp(-sky_sq(b / (0.3 * wd))) * J.a.w;\r\n  let glowN = sky_fbm(d * 5.0 + seed + 3.0, 6) * 0.5 + 0.5;\r\n  let grain = sky_fbm(d * 28.0 + seed + 9.0, 4) * 0.5 + 0.5;\r\n  var lum = disk * (0.25 + 0.75 * glowN) * (0.7 + 0.6 * grain) * (0.55 + 0.45 * exp(-sky_sq(toCore / 1.4)));\r\n  lum += bulge * 1.6 * (0.8 + 0.4 * glowN);\r\n  lum += 0.02;\r\n  // Staubbahnen: verzweigte dunkle Adern in der Mittelebene\r\n  let q = d * 7.0 + vec3f(sky_fbm(d * 3.0 + seed + 21.0, 4), sky_fbm(d * 3.0 + seed + 37.0, 4), 0.0) * 1.2;\r\n  let lanes = smoothstep(-0.1, 0.45, sky_fbm(q + seed, 6));\r\n  let dust = clamp(lanes * (thin * 1.2 + disk * 0.35) * J.d.y, 0.0, 0.8);\r\n  lum *= 1.0 - dust;\r\n  let tint = J.d.x;\r\n  var col = mix(vec3f(0.78, 0.84, 1.0), vec3f(1.0, 0.82, 0.6), clamp(bulge * 1.4 + tint, 0.0, 1.0)) * lum;\r\n  let hii = pow(max(sky_fbm(d * 9.0 + seed + 51.0, 5) - 0.18, 0.0) * 3.0, 3.0) * disk * (1.0 - dust);\r\n  col += vec3f(1.0, 0.22, 0.28) * hii * 0.35 * J.d.z;\r\n  col *= J.a.y;\r\n  let dens = clamp(0.15 + disk * (1.0 - 0.7 * dust) + bulge, 0.0, 2.0);\r\n  textureStore(dst, vec2u(px), face, vec4f(col, dens));\r\n}\r\n";
const draw = "// Himmel im Bild: Milchstraßen-Karte + punktförmige Sterne (Gauß-Scheibchen, pixelgenau, ohne Flimmern).\r\n// n = Kartengröße (0 = Karte noch nicht fertig), neb/stars = Helligkeiten, pix = Pixelwinkel.\r\nfn sky_stars(d: vec3f, pix: f32, dens: f32) -> vec3f { let f = sky_face(d); return sky_stars_fu(f, sky_uv(d, f), pix, dens); }\r\n// Seite und uv kommen vom Aufrufer: skyColor braucht sie ohnehin für die Karte (spart je Himmelspixel sky_face + zwei atan)\r\nfn sky_stars_fu(f: i32, uv: vec2f, pix: f32, dens: f32) -> vec3f {\r\n  var acc = vec3f(0.0);\r\n  var keeps = array<f32, 3>(0.3, 0.2, 0.12);\r\n  var gains = array<f32, 3>(1.0, 0.55, 0.3);\r\n  for (var L = 0; L < 3; L++) {\r\n    let cells = 70.0 * exp2(f32(L));\r\n    let g = uv * cells;\r\n    let id = floor(g);\r\n    let h = sky_hash33(vec3f(id, f32(f) * 17.0 + f32(L) * 131.0));\r\n    if (h.z > keeps[L] * mix(0.6, 1.6, clamp(dens * 0.6, 0.0, 1.0))) { continue; }\r\n    let pos = id + 0.25 + 0.5 * h.xy;\r\n    let r = length(g - pos) / cells * 1.5708;\r\n    let b = sky_hash13(vec3f(id * 1.37, f32(f) + f32(L) * 7.0));\r\n    let flux = (pow(b, 16.0) * 5.0 + 0.018 * b * b) * gains[L];\r\n    let sig = pix * 0.55;\r\n    let I = flux * exp(-r * r / (2.0 * sig * sig));\r\n    let tc = sky_hash13(vec3f(id, 5.0 + f32(L)));\r\n    acc += I * mix(vec3f(1.0, 0.78, 0.6), vec3f(0.72, 0.82, 1.0), tc);\r\n  }\r\n  return acc;\r\n}\r\nfn skyColor(tx: texture_2d_array<f32>, sm: sampler, d: vec3f, pix: f32, n: f32, neb: f32, stars: f32) -> vec3f {\r\n  var col = vec3f(0.0);\r\n  var dens = 0.4;\r\n  let f = sky_face(d);\r\n  let uv0 = sky_uv(d, f);\r\n  if (n > 0.5) {\r\n    let uv = uv0 * ((n - 1.0) / n) + 0.5 / n;\r\n    let nb = textureSampleLevel(tx, sm, uv, f, 0.0);\r\n    col = nb.rgb * neb;\r\n    dens = nb.a;\r\n  }\r\n  return col + sky_stars_fu(f, uv0, pix, dens) * stars;\r\n}\r\n";
const mip = "// Mipmap-Stufe als 2×2-Mittel (WebGPU hat kein generateMipmap)\r\n@group(0) @binding(0) var src: texture_2d_array<f32>;\r\n@group(0) @binding(1) var dst: texture_storage_2d_array<rgba16float, write>;\r\n@compute @workgroup_size(8, 8)\r\nfn skyMip(@builtin(global_invocation_id) gid: vec3u) {\r\n  let sz = textureDimensions(dst);\r\n  if (gid.x >= sz.x || gid.y >= sz.y) { return; }\r\n  let p = vec2i(gid.xy) * 2;\r\n  let l = i32(gid.z);\r\n  let c = textureLoad(src, p, l, 0) + textureLoad(src, p + vec2i(1, 0), l, 0) + textureLoad(src, p + vec2i(0, 1), l, 0) + textureLoad(src, p + vec2i(1, 1), l, 0);\r\n  textureStore(dst, gid.xy, l, c * 0.25);\r\n}\r\n";
const SKY_GEN_WGSL = common + gen;
const SKY_DRAW_WGSL = common + draw;
const SKY_DEFAULT = { width: 1, core: 1, dust: 1, hii: 1, bright: 0.85, hue: 0.5 };
function rng(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }
  return () => {
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross$1 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function skyParams(seed, look = SKY_DEFAULT) {
  const R = rng(seed + "|galaxy");
  const pole = norm([R() * 2 - 1, R() * 2 - 1, R() * 2 - 1]);
  const core = norm(cross$1(pole, norm([R() * 2 - 1, R() * 2 - 1, R() * 2 - 1])));
  const p = new Float32Array(32);
  p.set([R() * 400, 0.1 * look.bright, look.width, look.core, ...pole, 0, ...core, 0, (look.hue - 0.5) * 0.3, look.dust, look.hii, 0]);
  return p;
}
class Sky {
  constructor(device, n) {
    this.device = device;
    this.n = n;
    this.levels = Math.floor(Math.log2(n)) + 1;
    this.tex = device.createTexture({
      size: [n, n, 6],
      format: "rgba16float",
      mipLevelCount: this.levels,
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING
    });
    this.view = this.tex.createView({ dimension: "2d-array" });
    this.genPipe = device.createComputePipeline({ layout: "auto", compute: { module: device.createShaderModule({ code: SKY_GEN_WGSL }), entryPoint: "skyGen" } });
    this.mipPipe = device.createComputePipeline({ layout: "auto", compute: { module: device.createShaderModule({ code: mip }), entryPoint: "skyMip" } });
    this.jobBuf = device.createBuffer({ size: 128, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  }
  device;
  n;
  tex;
  view;
  ready = false;
  face = 6;
  lauf = 0;
  /** ändert sich mit jeder neu gerechneten Seite der Karte (für den Himmel-Zwischenspeicher) */
  get stand() {
    return this.lauf * 8 + this.face;
  }
  get fertig() {
    return this.face > 6;
  }
  params = new Float32Array(32);
  genPipe;
  mipPipe;
  jobBuf;
  levels;
  /** Neuen Himmel anfordern; er entsteht in den nächsten Bildern. */
  generate(seed, look = SKY_DEFAULT) {
    this.params = skyParams(seed, look);
    this.face = 0;
    this.lauf++;
  }
  /** Pro Bild aufrufen (vor dem Zeichnen): rechnet höchstens eine Würfelseite, zuletzt die Mipmaps. */
  tick(enc) {
    if (this.face > 6) return;
    const d = this.device, n = this.n;
    if (this.face < 6) {
      const p = this.params.slice();
      p.set([n, n, 0, 0], 24);
      p.set([0, 0, this.face, n], 28);
      d.queue.writeBuffer(this.jobBuf, 0, p);
      const pass2 = enc.beginComputePass();
      pass2.setPipeline(this.genPipe);
      pass2.setBindGroup(0, d.createBindGroup({ layout: this.genPipe.getBindGroupLayout(0), entries: [
        { binding: 0, resource: { buffer: this.jobBuf } },
        { binding: 1, resource: this.tex.createView({ dimension: "2d-array", baseMipLevel: 0, mipLevelCount: 1 }) }
      ] }));
      pass2.dispatchWorkgroups(Math.ceil(n / 8), Math.ceil(n / 8));
      pass2.end();
      this.face++;
      return;
    }
    const pass = enc.beginComputePass();
    pass.setPipeline(this.mipPipe);
    for (let l = 1; l < this.levels; l++) {
      const s = Math.max(1, n >> l);
      pass.setBindGroup(0, d.createBindGroup({ layout: this.mipPipe.getBindGroupLayout(0), entries: [
        { binding: 0, resource: this.tex.createView({ dimension: "2d-array", baseMipLevel: l - 1, mipLevelCount: 1 }) },
        { binding: 1, resource: this.tex.createView({ dimension: "2d-array", baseMipLevel: l, mipLevelCount: 1 }) }
      ] }));
      pass.dispatchWorkgroups(Math.ceil(s / 8), Math.ceil(s / 8), 6);
    }
    pass.end();
    this.face = 7;
    this.ready = true;
  }
}
export { Sky, SKY_DRAW_WGSL, skyParams };
