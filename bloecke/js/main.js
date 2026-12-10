// Block Main: verbindet Oberfläche, Renderer und Nachbild. Zwei Betriebsarten:
//  Vorschau   – bei Bewegung/Reglern: ganzes Bild in groben Blöcken (Blockgröße regelt sich auf ~60 fps),
//  Verfeinern – in Ruhe: volle Auflösung, je Bild nur so viele Zeilen, wie das Zeitbudget erlaubt (Zeilenzahl regelt sich auf ~60 fps).
// Test-Zugriff: window.__arg.
import { neuW, KARTEN } from './parameter.js';
import { baueOberflaeche } from './oberflaeche.js';
import { ladeKarte, platzhalter } from './bild.js';
import { Renderer } from './renderer.js';
import { Nachbild } from './nachbild.js';
import { t as tr } from './sprache.js';

const st = document.getElementById('st');
const zeigeFehler = (t) => { const f = document.getElementById('fehler'); f.style.display = 'block'; f.textContent = t; };
const BLOCK = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];   // mögliche Blockgrößen der Vorschau
const RUHE_MS = 150;                                         // so lange nichts geändert → Verfeinern
const ZIEL_MS = 22;                                          // darüber: zu langsam (60 fps = 16,7 ms, Puffer für Schwankung)

async function main() {
  if (!navigator.gpu) { zeigeFehler('WebGPU nicht verfügbar (https oder localhost + aktueller Chrome nötig).'); return; }
  const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) { zeigeFehler('Kein WebGPU-Adapter.'); return; }
  const device = await adapter.requestDevice();
  device.addEventListener?.('uncapturederror', (e) => zeigeFehler('GPU-Fehler: ' + e.error.message));
  const gpuName = `${adapter.info.vendor} ${adapter.info.architecture}`;
  const maybeIgpu = /amd|intel/i.test(adapter.info.vendor);
  const cv = document.getElementById('cv'); const ctx = cv.getContext('webgpu');
  const format = navigator.gpu.getPreferredCanvasFormat();
  ctx.configure({ device, format, alphaMode: 'opaque' });

  const R = new Renderer(device);
  const N = new Nachbild(device, format, R.q);
  for (const [n, m] of [['Rechnen', R.module[0]], ['HDR', R.module[1]], ['Bloom', N.module[0]], ['Kino', N.module[1]]]) {
    const fe = (await m.getCompilationInfo()).messages.filter((x) => x.type === 'error');
    if (fe.length) { zeigeFehler(`WGSL ${n}:\n` + fe.map((x) => `${x.lineNum}:${x.linePos} ${x.message}`).join('\n')); return; }
  }

  const W = neuW();
  // ---- Simulation als Farbquelle (Rechenkern der Live-Seite, bloecke/kern/arghkern.js: gebaut aus procedural-planets src/gas/arghkern.ts) ----
  let kern = null, kernLaedt = false, simAktiv = false, letztesPreset = null, simTab = false;
  // Ringe und Achsneigung des gewählten Planeten der Live-Seite übernehmen (preset.rings, preset.tilt); Jupiter-Vorlage hat keine: dann die Demo-Ringe
  const linear = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => Math.pow(v / 255, 2.2)); };   // wie hexToLinear der Live-Seite
  function ringeVomPlaneten(p) {
    if (p.rings) { const c = linear(p.rings.color); Object.assign(W, { roll: p.tilt, ringe: 1, ringIn: p.rings.inner, ringOut: p.rings.outer, ringOp: p.rings.opacity, ringR: c[0], ringG: c[1], ringB: c[2] }); }
    else if (p.name === 'Jupiter') Object.assign(W, { roll: 12.8, ringe: 1, ringIn: 1.72, ringOut: 2.757, ringOp: 0.66, ringR: 0.619, ringG: 0.56, ringB: 0.494 });
    else Object.assign(W, { roll: p.tilt, ringe: 0 });
    ui?.sync(); aendere();
  }
  // Rechenkern der Live-Seite (bloecke/kern/arghkern.js, gebaut aus procedural-planets src/gas/arghkern.ts) mit ihrem vollständigen Menü (kern.menue): Planet, Verfahren, Gitter, Grafik … ohne eigene Regler daneben
  // Abschnitte des Menüs, die nur die eigene Darstellung der Live-Seite einstellen (Relief, Licht, Bildrate/Hochskalierung): die Demo zeichnet selbst, dort wären es tote Regler
  const NUR_LIVE_BILD = /^(Relief|Licht und Ansicht|Grafik: Aufl)/;
  function verbergeUnwirksame() { document.querySelectorAll('#simMenue details').forEach((d) => { if (NUR_LIVE_BILD.test(d.querySelector('summary')?.textContent || '')) d.hidden = true; }); }
  async function kernStarten() {
    kernLaedt = true;
    const m = await import('../kern/arghkern.js');
    const k = new m.ArghKern(device, 16, 16); const a = k.app, S = a.S;
    S.look = 'dye'; S.eddyStrength = 1.5;   // Flüssigkeit, Wert wie reaktion.ts (EDDY_BY_LOOK)
    S.preset = 'Jupiter'; a.applyPreset(); a.allocParticles(); a.needsDye = true;
    kern = k; kernLaedt = false;
    k.menue(document.getElementById('simMenue'));
    verbergeUnwirksame();
  }
  if (innerWidth < 720) { W.skala = 0.6; }   // Handy: weniger Pixel (v3: Licht-Karte 1024×512)
  let texInfo = '', rw = 0, rh = 0;
  // Zustand der Schleife
  let modus = 'vorschau', stufe = 3, rows = 64, sweep = 0, cursor = 0, seed = 0, fertig = false, postDirty = true;
  let letzteAenderung = performance.now(), ema = 16.7, tLetzt = performance.now(), nr = 0, sperreBis = 0, letzteSteigerung = -1e9, gut = 0;
  R.setzeKarte(platzhalter(device));

  
  // v3 (Licht-Cache): Karte backen, Kamera/Zoom ändern sie nicht. art = 'kamera' → nur neu zeichnen
  let letzteKamera = 0, bakeCursor = 0, bakeSweep = 0, bakeFertig = false, bakeReset = true, nurZeigen = false;
  const aendere = (art) => {
    letzteAenderung = performance.now(); fertig = false;
    if (art === 'kamera' && W.verfahren === 3) { nurZeigen = true; return; }
    if (art === 'kamera' && kern?.bereit && W.quelle > 0) { letzteKamera = letzteAenderung; return; }   // live: Mittelung läuft weiter, kein Neustart bei 64 Samples
    modus = 'vorschau'; sweep = 0; cursor = 0; bakeCursor = 0; bakeSweep = 0; bakeFertig = false; bakeReset = true;
  };
  async function karte(quelle, name) {
    try { const k = await ladeKarte(device, quelle, name); R.setzeKarte(k.tex); texInfo = k.info; }
    catch (e) { texInfo = 'Bild-Fehler: ' + e.message; }
    aendere();
  }
  function groesse() {
    const dpr = Math.min(window.devicePixelRatio || 1, 4);
    const bw = Math.max(1, cv.clientWidth), bh = Math.max(1, cv.clientHeight);
    const w = Math.max(64, Math.min(4096, Math.floor(bw * dpr * W.skala))), h = Math.max(64, Math.floor(w * bh / bw));
    if (w === rw && h === rh && R.acc) return;
    rw = w; rh = h; cv.width = w; cv.height = h;
    R.groesse(w, h); N.groesse(w, h); rows = Math.max(8, Math.floor(h / 8)); aendere();
  }
  const ui = baueOberflaeche(W, {
    aendert: (art) => { if (art === 'post') postDirty = true; else aendere(art); },
    karte: (i) => karte(KARTEN[i].url, KARTEN[i].name),
    datei: (f) => karte(f, f.name),
    groesse,
  });
  new ResizeObserver(groesse).observe(cv);
  document.getElementById('mondeBild').onclick = () => { Object.assign(W, { monde: 1, mondSkala: 12, dist: 650 }); ui.sync(); aendere(); };   // Monde sind bei Standardkamera außerhalb des Bildes und bei Echtgröße nur Punkte
  const lb = document.getElementById('liveStart'), qs = document.getElementById('quelle');
  const lbText = () => { lb.textContent = W.quelle > 0 ? '■ Live-Simulation stoppen' : '▶ Live-Simulation starten'; };
  lb.onclick = () => { W.quelle = W.quelle > 0 ? 0 : 1; qs.value = W.quelle; lbText(); aendere(); };
  qs.addEventListener('change', lbText);
  for (const [id, pane] of [['tabR', 'paneR'], ['tabS', 'paneS']]) document.getElementById(id).onclick = () => {   // zwei getrennte Menüs: Render (Demo) und Simulation (Live-Seite, 1:1)
    simTab = id === 'tabS';
    for (const [i2, p2] of [['tabR', 'paneR'], ['tabS', 'paneS']]) { document.getElementById(i2).classList.toggle('an', i2 === id); document.getElementById(p2).hidden = p2 !== pane; }
  };
  window.__messe = async (n, art) => {   // GPU-Millisekunden je Bild: n Bilder in einem Befehlsstapel; art 'zeigen' (nur Zeichnen), 'backen' (Karte + Zeichnen), 'probe' (v1: ein Sample, ganzes Bild)
    R.gruppen(N.hdr); const enc = device.createCommandEncoder();
    const st = art === 'probe' ? { modus: 2, row0: 0, rows: rh, block: 1, spp: 1 } : { modus: 4, row0: 0, rows: art === 'backen' ? R.CH : 0, block: 1, spp: 1, cw: R.CW, ch: R.CH, bake: art === 'backen' };
    for (let i = 0; i < n; i++) R.kodiere(enc, W, 1000 + i, st, true);
    const t0 = performance.now(); device.queue.submit([enc.finish()]); await device.queue.onSubmittedWorkDone(); return (performance.now() - t0) / n;
  };
  window.__arg = { kern: () => kern, simTab: (an) => { simTab = !!an; }, W, setze: (o) => { Object.assign(W, o); ui.sync(); groesse(); aendere(); }, karte, stand: () => ({ frame: sweep * W.spp, gpuName, texInfo, rw, rh, modus, block: BLOCK[stufe], rows, ema: +ema.toFixed(1), fertig }) };

  groesse();
  await karte(KARTEN[W.karte].url, KARTEN[W.karte].name);

  // Regler: hält die Bildzeit bei ~60 fps. Zu langsam → weniger Arbeit je Bild; lange gut → vorsichtig mehr (mit Sperre nach Fehlversuch).
  function regle() {
    nr++;
    const verfeinern = modus === 'verfeinern';
    if (ema > ZIEL_MS) {
      if (nr - letzteSteigerung < 60) sperreBis = nr + 900;     // gerade erst gesteigert und gescheitert → eine Weile nicht wieder versuchen
      if (verfeinern) rows = Math.max(4, Math.floor(rows * 0.75)); else stufe = Math.min(BLOCK.length - 1, stufe + 1);
      gut = 0; ema = 16.7;
    } else if (ema < ZIEL_MS - 4) {
      gut++;
      if (gut > 45 && nr >= sperreBis) {
        if (verfeinern) rows = Math.min(rh, Math.ceil(rows * 1.2)); else stufe = Math.max(0, stufe - 1);
        gut = 0; letzteSteigerung = nr;
      }
    }
  }

  function bild() {
    const jetzt = performance.now(), dt = jetzt - tLetzt; tLetzt = jetzt;
    if (dt < 250 && !document.hidden) ema = ema * 0.88 + dt * 0.12;
    let simAn = false;
    if (W.cacheB !== R.CW) { R.setzeCache(W.cacheB); aendere(); }
    if (!kern && !kernLaedt && (W.quelle > 0 || simTab)) kernStarten();
    if (kern && W.quelle > 0) {
      if (kern.app.preset !== letztesPreset) { letztesPreset = kern.app.preset; ringeVomPlaneten(letztesPreset); }
      kern.pruefeNeustart();   // Menü hat neu gestartet (Planet, Gitter …): wieder vorrechnen
      if (kern.bereit || kern.vorrechnen(8)) {
        simAn = true; simAktiv = true;
        R.setzeSim(kern.schritt(Math.min(dt, 100) / 1000).cube);
        fertig = false; if (modus !== 'verfeinern') { modus = 'verfeinern'; sweep = 1; cursor = 0; } sweep = Math.max(sweep, 1);
      }
    } else if (simAktiv) { simAktiv = false; R.setzeSim(null); aendere(); }
    if (modus === 'vorschau' && jetzt - letzteAenderung > RUHE_MS) { modus = 'verfeinern'; sweep = 0; cursor = 0; }
    const arbeitet = !fertig;
    if (arbeitet || postDirty) {
      R.gruppen(N.hdr);
      const b = BLOCK[stufe];
      let steuer;
      if (W.verfahren === 3) { modus = 'verfeinern'; const CH = R.CH, bRows = Math.max(8, Math.ceil(rows * CH / rh)); steuer = { modus: 4, row0: bakeCursor, rows: Math.min(bRows, CH - bakeCursor), block: 1, spp: 1, keep: simAn ? 1 - 1 / W.ema : 1, cw: R.CW, ch: CH, bake: !bakeFertig || simAn, bakeReset }; }
      else if (simAn && W.verfahren === 1) steuer = { modus: 2, row0: 0, rows: rh, block: 1, spp: W.sppLive, keep: jetzt - letzteKamera < 300 ? Math.min(0.35, 1 - 1 / W.ema) : 1 - 1 / W.ema };   // live: ganzes Bild je Bild mit sppLive Samples; Mittelung ema (1 = nur dieses Bild)
      else if (modus === 'vorschau') steuer = { modus: 0, row0: 0, rows: rh, block: b, spp: W.sppV };
      else steuer = { modus: sweep === 0 ? 1 : 2, row0: cursor, rows: Math.min(rows, rh - cursor), block: b, spp: W.spp, keep: simAn ? (jetzt - letzteKamera < 300 ? 0.35 : 1 - 1 / W.ema) : 1 };
      const enc = device.createCommandEncoder();
      R.kodiere(enc, W, ++seed, steuer, arbeitet);
      N.kodiere(enc, ctx.getCurrentTexture().createView());
      device.queue.submit([enc.finish()]);
      if (arbeitet && W.verfahren === 3) {
        regle();
        if (steuer.bake) { bakeCursor += steuer.rows; if (bakeCursor >= R.CH) { bakeCursor = 0; bakeSweep++; if (!simAn && bakeSweep >= W.maxS) bakeFertig = true; } }
        bakeReset = false; nurZeigen = false;
        if (bakeFertig && !simAn) { fertig = true; sweep = W.maxS; }
      } else if (arbeitet && W.verfahren === 2) { fertig = true; modus = 'verfeinern'; sweep = W.maxS; }   // v2: ein Durchgang genügt
      else if (arbeitet && simAn && W.verfahren === 1) { /* live: keine Zeilenregelung, jedes Bild ganz */ }
      else if (arbeitet) {
        regle();
        if (modus === 'verfeinern') {
          cursor += steuer.rows;
          if (cursor >= rh) { cursor = 0; sweep++; if (sweep * W.spp >= W.maxS) fertig = true; }
        }
      }
      postDirty = false;
    }
    const pct = Math.min(100, Math.round(((sweep + cursor / rh) * W.spp / W.maxS) * 100));
    const was = W.verfahren === 3 && !simAn ? (bakeFertig ? 'Licht-Cache fertig' : `Licht-Cache ${Math.round(100 * (bakeSweep + bakeCursor / R.CH) / W.maxS)}%`) : W.quelle > 0 ? (simAn ? 'live · Simulation der Live-Seite' : 'Simulation: Vorrechnen …') : modus === 'vorschau' ? `${tr('st_prev', 'Vorschau')} 1/${BLOCK[stufe]}` : fertig ? tr('st_done', 'fertig') : `${tr('st_refine', 'Verfeinern')} ${pct}%`;
    st.textContent = `${gpuName} · ${rw}×${rh} · ${was} · ${ema.toFixed(0)} ms · ${tr('st_samples', 'Samples')} ${Math.min(sweep * W.spp, W.maxS)}/${W.maxS} · ${texInfo}` + (maybeIgpu && ema > 30 ? ' · ' + tr('st_gpu', 'Tipp: läuft vermutlich auf der integrierten Grafik – Chrome in den Windows-Grafikeinstellungen auf „Hohe Leistung“ stellen') : '');
    requestAnimationFrame(bild);
  }
  requestAnimationFrame(bild);
}
main().catch((e) => zeigeFehler('Fehler: ' + (e.stack || e)));
