// Block Renderer: Rechen-Pass (Volumen-Raymarching, Samples aufsummieren) + HDR-Pass. Besitzt Akkumulationspuffer und die zwei Uniform-Puffer.
import { WGSL_P, WGSL_Q } from '../wgsl/gemeinsam.js';
import { WGSL_KOPF } from '../wgsl/kopf.js';
import { WGSL_ZUFALL } from '../wgsl/zufall.js';
import { WGSL_RAUSCHEN } from '../wgsl/rauschen.js';
import { WGSL_FARBE } from '../wgsl/farbe.js';
import { WGSL_MEDIUM } from '../wgsl/medium.js';
import { WGSL_LICHT } from '../wgsl/licht.js';
import { WGSL_SATURN } from '../wgsl/saturn.js';
import { WGSL_MONDKRATER } from '../wgsl/mondkrater.js';
import { WGSL_RECHNEN_KERN } from '../wgsl/rechnen.js';
import { WGSL_HDR } from '../wgsl/hdr.js';
import { WGSL_SCHNELL_KERN } from '../wgsl/schnell.js';
import { WGSL_CACHE_KERN } from '../wgsl/cache.js';
import { schreibeP, schreibeQ } from './parameter.js';
import { Sky, SKY_DRAW_WGSL } from './himmel.js';

export const RECHEN_CODE = [WGSL_P, WGSL_KOPF, SKY_DRAW_WGSL, WGSL_ZUFALL, WGSL_RAUSCHEN, WGSL_FARBE, WGSL_MEDIUM, WGSL_LICHT, WGSL_MONDKRATER, WGSL_SATURN, WGSL_RECHNEN_KERN].join('\n');
export const SCHNELL_CODE = [WGSL_P, WGSL_KOPF, WGSL_ZUFALL, WGSL_RAUSCHEN, WGSL_FARBE, WGSL_MEDIUM, WGSL_LICHT, WGSL_MONDKRATER, WGSL_SATURN, WGSL_SCHNELL_KERN].join('\n');
// Simulation als Farbquelle: dieselben Shader, nur die Foto-Karte (texture_2d, Kugelprojektion) durch die Würfelkarte des Farbstoffs ersetzt.
// Richtung Demo → Würfelkarte der Live-Seite: (y, z, x) (Demo z oben, Live-Seite y oben; Zuordnung aus procedural-planets src/gas/original/farbe.ts übernommen).
const zuSim = (code) => code
  .replace('var tex: texture_2d<f32>;', 'var tex: texture_cube<f32>;')
  .replace(/fn texSphere\([\s\S]*?\n\}\n/, 'fn texSphere(p: vec3<f32>) -> vec3<f32> { let n = p / max(length(p), 1e-12); return textureSampleLevel(tex, smp, vec3<f32>(n.y, n.z, n.x), 0.0).rgb; }\n');
export const CACHE_CODE = [WGSL_P, WGSL_KOPF, WGSL_ZUFALL, WGSL_RAUSCHEN, WGSL_FARBE, WGSL_MEDIUM, WGSL_LICHT, WGSL_MONDKRATER, WGSL_SATURN, WGSL_CACHE_KERN].join('\n');
export const HDR_CODE = [WGSL_P, WGSL_Q, WGSL_HDR].join('\n');

export class Renderer {
  constructor(device) {
    this.device = device;
    this.p = device.createBuffer({ size: 20 * 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    this.q = device.createBuffer({ size: 4 * 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    this.smp = device.createSampler({ magFilter: 'linear', minFilter: 'linear', addressModeU: 'repeat', addressModeV: 'clamp-to-edge' });
    this.module = [device.createShaderModule({ code: RECHEN_CODE }), device.createShaderModule({ code: HDR_CODE }), device.createShaderModule({ code: SCHNELL_CODE })];
    this.sky = new Sky(device, innerWidth < 720 ? 512 : 1024); this.sky.generate('1');   // Karte einmal erzeugen (7 Schritte), steht fest im Raum
    for (let i = 0; i < 7; i++) { const e = device.createCommandEncoder(); this.sky.tick(e); device.queue.submit([e.finish()]); }
    this.setzeCache(innerWidth < 720 ? 1024 : 2048);
    this.pSchnell = device.createComputePipeline({ layout: 'auto', compute: { module: this.module[2], entryPoint: 'main' } });
    this.pRechnen = device.createComputePipeline({ layout: 'auto', compute: { module: this.module[0], entryPoint: 'main' } });
    this.pHdr = device.createComputePipeline({ layout: 'auto', compute: { module: this.module[1], entryPoint: 'main' } });
    this.acc = null; this.bgR = null; this.bgH = null; this.w = 0; this.h = 0;
  }
  /** view = Würfelkarte des simulierten Farbstoffs (oder null = Foto) */
  setzeSim(view) { this.sim = view; }
  setzeCache(cw) {   // Breite der Licht-Karte (v3); Höhe = Hälfte
    if (this.CW === cw) return;
    this.CW = cw; this.CH = cw / 2; this.bake?.destroy();
    this.bake = this.device.createBuffer({ size: cw * this.CH * 8, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
    this.cFuer = null;
  }
  setzeKarte(tex) { this.karte = tex; this.bgR = null; this.bgS = null; this.bgC = null; }
  groesse(w, h) { this.acc?.destroy(); this.w = w; this.h = h; this.acc = this.device.createBuffer({ size: w * h * 16, usage: GPUBufferUsage.STORAGE });
    this.bgR = null; this.simFuer = null; this.cFuer = null; this.bgS = null; this.bgH = null; }
  gruppen(hdrTex) {
    const d = this.device, e = (binding, resource) => ({ binding, resource });
    if (!this.bgR) this.bgR = d.createBindGroup({ layout: this.pRechnen.getBindGroupLayout(0), entries: [e(0, { buffer: this.p }), e(1, { buffer: this.acc }), e(2, this.karte.createView()), e(3, this.smp), e(4, this.sky.view)] });
    if (!this.bgS) this.bgS = d.createBindGroup({ layout: this.pSchnell.getBindGroupLayout(0), entries: [e(0, { buffer: this.p }), e(1, { buffer: this.acc }), e(2, this.karte.createView()), e(3, this.smp)] });
    if (this.sim && this.simFuer !== this.sim) {
      const mk = (code) => d.createComputePipeline({ layout: 'auto', compute: { module: d.createShaderModule({ code: zuSim(code) }), entryPoint: 'main' } });
      this.pRS ??= mk(RECHEN_CODE); this.pSS ??= mk(SCHNELL_CODE);
      const g = (pipe, mitHimmel) => d.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [e(0, { buffer: this.p }), e(1, { buffer: this.acc }), e(2, this.sim), e(3, this.smp), ...(mitHimmel ? [e(4, this.sky.view)] : [])] });
      this.bgRS = g(this.pRS, true); this.bgSS = g(this.pSS, false); this.simFuer = this.sim;
    }
    const tv = this.sim ?? this.karte.createView();
    if (this.cFuer !== tv) {
      const mk = (code, ep) => d.createComputePipeline({ layout: 'auto', compute: { module: d.createShaderModule({ code }), entryPoint: ep } });
      const cc = this.sim ? zuSim(CACHE_CODE) : CACHE_CODE;
      if (this.cSim !== !!this.sim || !this.pBake) { this.pBake = mk(cc, 'bakeKern'); this.pZeige = mk(cc, 'zeige'); this.cSim = !!this.sim; }
      const g = (pipe) => d.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [e(0, { buffer: this.p }), e(1, { buffer: this.acc }), e(2, tv), e(3, this.smp), e(4, { buffer: this.bake })] });
      this.bgBake = g(this.pBake); this.bgZeige = g(this.pZeige); this.cFuer = tv;
    }
    if (!this.bgH || this.hdrTex !== hdrTex) { this.hdrTex = hdrTex; this.bgH = d.createBindGroup({ layout: this.pHdr.getBindGroupLayout(0), entries: [e(0, { buffer: this.p }), e(1, { buffer: this.q }), e(2, { buffer: this.acc }), e(3, hdrTex.createView())] }); }
  }
  // st = Steuerung (siehe parameter.js schreibeP); rechnen = false: nur HDR neu füllen (Nachbearbeitungsregler), Samples bleiben
  kodiere(enc, W, seed, st, rechnen) {
    const u = schreibeP(W, this.w, this.h, seed, { ...st, himmelN: this.sky.ready ? this.sky.n : 0 });
    this.device.queue.writeBuffer(this.p, 0, u);
    this.device.queue.writeBuffer(this.q, 0, schreibeQ(W, seed, this.w / this.h));
    if (W.verfahren === 3 && st.bakeReset) enc.clearBuffer(this.bake);
    const cp = enc.beginComputePass();
    if (rechnen && W.verfahren === 3) {   // v3: Licht-Karte weiterrechnen (nur solange sie nicht fertig ist), dann zeichnen
      if (st.bake) { cp.setPipeline(this.pBake); cp.setBindGroup(0, this.bgBake); cp.dispatchWorkgroups(Math.ceil(this.CW / 8), Math.ceil(st.rows / 8)); }
      cp.setPipeline(this.pZeige); cp.setBindGroup(0, this.bgZeige); cp.dispatchWorkgroups(Math.ceil(this.w / 8), Math.ceil(this.h / 8));
    } else     if (rechnen && W.verfahren === 2) {   // v2 schnell: ganzes Bild in einem Durchgang
      cp.setPipeline(this.sim ? this.pSS : this.pSchnell); cp.setBindGroup(0, this.sim ? this.bgSS : this.bgS); cp.dispatchWorkgroups(Math.ceil(this.w / 8), Math.ceil(this.h / 8));
    } else if (rechnen) {
      const b = st.modus === 0 ? st.block : 1;
      const nx = Math.ceil(Math.ceil(this.w / b) / 8), ny = Math.ceil((st.modus === 0 ? Math.ceil(this.h / b) : st.rows) / 8);
      cp.setPipeline(this.sim ? this.pRS : this.pRechnen); cp.setBindGroup(0, this.sim ? this.bgRS : this.bgR); cp.dispatchWorkgroups(nx, ny);
    }
    cp.setPipeline(this.pHdr); cp.setBindGroup(0, this.bgH); cp.dispatchWorkgroups(Math.ceil(this.w / 8), Math.ceil(this.h / 8));
    cp.end();
  }
}
