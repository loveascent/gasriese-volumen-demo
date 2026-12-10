// Block Parameter: Regler-Tabelle, Standardwerte, Kameramathematik und das Packen in die zwei Uniform-Felder P (Rechnen) und Q (Kino).
// Eintrag: [Gruppe, Beschriftung, Schlüssel, min, max, Schritt, Standard, Einheit, 'post' = ändert nur die Nachbearbeitung, setzt die Samples nicht zurück]
export const SPEC = [
  ['g_farbe', 'Drehung Z (Objekt)', 'rotZ', 0, 360, 1, 0, '°'],
  ['g_dichte', 'Mix-Faktor f (Textur → Verzerrung)', 'mixF', 0, 1, 0.001, 0.111, ''],
  ['g_dichte', 'ColorRamp Weiß-Position t', 'rampT', 0, 0.95, 0.001, 0.185, ''],
  ['g_dichte', 'Invert-Faktor', 'invert', 0, 1, 1, 0, ''],
  ['g_dichte', 'Würfel-Halbkante R (Szenen-Einh.)', 'R', 10, 100, 1, 48, ''],
  ['g_volumen', 'Hue (0,5 = neutral)', 'hue', 0, 1, 0.005, 0.5, ''],
  ['g_volumen', 'Saturation', 'sat', 0, 3, 0.01, 1.5, ''],
  ['g_volumen', 'Value', 'val', 0, 3, 0.01, 1, ''],
  ['g_volumen', 'Dichte Planet', 'dichte', 0.05, 20, 0.05, 1, ''],
  ['g_volumen', 'Anisotropie g (HG)', 'aniso', -0.9, 0.9, 0.01, 0, ''],
  ['g_atm', 'Dichte Atmosphäre', 'atmD', 0, 0.3, 0.001, 0.012, ''],
  ['g_atm', 'Mehrfachstreuung (Oktaven, 1 = Original)', 'multi', 1, 6, 1, 1, ''],
  ['g_atm', 'Rampe Weiß-Position', 'atmW', 0.05, 1, 0.01, 1, ''],
  ['g_atm', 'Farbe R', 'atmR', 0, 1, 0.01, 0.9, ''],
  ['g_atm', 'Farbe G', 'atmG', 0, 1, 0.01, 0.75, ''],
  ['g_atm', 'Farbe B', 'atmB', 0, 1, 0.01, 0.7, ''],
  ['g_licht', 'Sonne Stärke (W/m²)', 'sunS', 0, 40, 0.5, 10.5, ''],
  ['g_licht', 'Sonne Azimut', 'sunAz', 0, 360, 1, 60, '°'],
  ['g_licht', 'Sonne Höhe', 'sunEl', -90, 90, 1, 15, '°'],
  ['g_licht', 'Belichtung', 'expo', 0.1, 8, 0.05, 1.3, '', 'post'],
  ['g_licht', 'Kamera Entfernung', 'dist', 80, 3000, 1, 200, ''],
  ['g_licht', 'Bildwinkel', 'fov', 5, 90, 1, 32, '°'],
  ['g_licht', 'Schrittweite (Szenen-Einh.)', 'schritt', 0.05, 2, 0.01, 0.49, ''],
  ['g_saturn', 'Ringdicke (halbe, Szene)', 'ringH', 0.02, 3, 0.01, 0.4, ''],
  ['g_saturn', 'Ring-Dichte (× τ)', 'ringTau', 0.05, 3, 0.05, 0.25, ''],
  ['g_saturn', 'Ring-Helligkeit (×)', 'ringHell', 0.2, 4, 0.05, 0.6, ''],
  ['g_saturn', 'Ring-Flauschigkeit (Rauschfrequenz)', 'flausch', 0.05, 1.5, 0.05, 0.25, ''],
  ['g_saturn', 'Tag (0 = 01.01.2000, Mondphasen)', 'tag', 0, 400, 0.1, 0, ''],
  ['g_saturn', 'Mondgröße (× real)', 'mondSkala', 1, 50, 1, 1, ''],
  ['g_himmel', 'Milchstraße (Helligkeit, 0 = aus)', 'himmelHell', 0, 4, 0.05, 0.4, ''],
  ['g_himmel', 'Milchstraße drehen (°)', 'himmelDreh', 0, 360, 1, 150, ''],
  ['g_himmel', 'Milchstraße kippen (°)', 'himmelNeig', -90, 90, 1, 0, ''],
  ['g_himmel', 'Sterne (Himmel der Live-Seite)', 'himmelSterne', 0, 3, 0.05, 1, ''],
  ['g_licht', 'Samples pro Bild', 'spp', 1, 8, 1, 1, ''],
  ['g_licht', 'Samples beim Drehen (Vorschau)', 'sppV', 1, 16, 1, 1, ''],
  ['g_licht', 'Samples pro Bild (live, ganzes Bild)', 'sppLive', 1, 64, 1, 4, ''],
  ['g_licht', 'Samples beim Drehen (Vorschau)', 'sppV', 1, 16, 1, 1, ''],
  ['g_licht', 'Samples pro Bild (live, ganzes Bild)', 'sppLive', 1, 64, 1, 4, ''],
  ['g_licht', 'Auflösung (Faktor)', 'skala', 0.25, 4, 0.05, 1.05, ''],
  ['g_licht', 'Max. Strahlschritte (Gitterdetail)', 'maxSchr', 128, 4096, 64, 1024, ''],
  ['g_licht', 'Schattenstrahl: Schritte', 'schattenS', 8, 256, 8, 64, ''],
  ['g_licht', 'Mittelung live (Bilder)', 'ema', 1, 32, 1, 6, '', 'post'],
  ['g_licht', 'Endsamples', 'maxS', 16, 4096, 16, 64, ''],
  ['g_proc', 'Voronoi-Skala', 'pSkala', 1, 40, 0.5, 1, ''],
  ['g_proc', 'Noise-Skala', 'pNoise', 0.5, 20, 0.5, 0.5, ''],
  ['g_proc', 'Verzerrung (Noise → Voronoi)', 'pDist', 0, 6, 0.05, 0, ''],
  ['g_proc', 'Streckung Z (Bänder)', 'pZ', 0.1, 8, 0.05, 0.1, ''],
  ['g_proc', 'Noise-Detail', 'pDet', 0, 7, 1, 0, ''],
  ['g_kino', 'Vignette', 'vign', 0, 1, 0.01, 0, '', 'post'],
  ['g_kino', 'Grading (Teal/Orange)', 'grade', 0, 1, 0.01, 0.08, '', 'post'],
  ['g_kino', 'Kontrast', 'kontrast', 0.5, 2, 0.01, 1, '', 'post'],
  ['g_kino', 'Sterne', 'sterne', 0, 1.5, 0.05, 1.5, '', 'post'],
];
export const STD = Object.fromEntries(SPEC.map((s) => [s[2], s[6]]));
export const NEBEN = { yaw: 0.25, pitch: 0.12, modus: 0, zentriert: 1, rampe: 0, format: 0, karte: 0, verfahren: 1, quelle: 0, ringe: 1, monde: 0, planet: 0, seedHex: 'bbd9b453', ringIn: 1.72, ringOut: 2.757, ringOp: 0.66, ringR: 0.619, ringG: 0.56, ringB: 0.494, roll: 12.8, /* Ringe + Neigung: Planet Zufall #bbd9b453 der Live-Seite */ cacheB: 2048, dyeRes: 768, velRes: 128, partikel: 1048576, zwischen: 0, pflege: 1, bindung: 0, stufe: 0, takt: 60, verteilen: 0, bloom: 0, bloomS: 0.1, korn: 0, chroma: 0 };
export const neuW = () => ({ ...STD, ...NEBEN });
export const IST_POST = new Set(SPEC.filter((s) => s[8] === 'post').map((s) => s[2]));

// Bildkarten (Lizenz/Quelle: siehe README, Abschnitt Daten)
export const KARTEN = [
  { name: 'Jupiter 4096×2048 (Solar System Scope, CC BY 4.0)', url: '../../karten/jupiter_4k_solarsystemscope.jpg' },
];

const norm = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l); };
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// Rechen-Uniform P (12 vec4): siehe WGSL-Blöcke (Index P[i].xyzw)
// st = { modus 0/1/2, row0, rows, block, spp }: Steuerung von Vorschau/Verfeinern (siehe wgsl/rechnen.js)
export function schreibeP(W, rw, rh, seed, st) {
  const cp = Math.cos(W.pitch), sp = Math.sin(W.pitch);
  const pos = [W.dist * Math.sin(W.yaw) * cp, -W.dist * Math.cos(W.yaw) * cp, W.dist * sp];
  const fwd = norm(pos.map((x) => -x));
  let right = norm(kreuz(fwd, [0, 0, 1])); let up = kreuz(right, fwd);
  { const rr = W.roll * Math.PI / 180, c = Math.cos(rr), s = Math.sin(rr); const r0 = right, u0 = up; right = r0.map((x, i) => x * c - u0[i] * s); up = r0.map((x, i) => x * s + u0[i] * c); }   // Achsneigung des Planeten (Live-Seite) = Rollen der Kamera
  const az = W.sunAz * Math.PI / 180, el = W.sunEl * Math.PI / 180;
  const sun = [Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el)];
  const asp = rw / rh, tf = Math.tan(W.fov * Math.PI / 360) * (asp < 1 ? 1 / asp : 1);   // Hochformat: Bildwinkel gilt für die schmale Seite, Planet wird nicht abgeschnitten
  const u = new Float32Array(80);
  u.set([rw, rh, seed, st.spp], 0);
  u.set([...pos, tf], 4);
  u.set([...right, W.modus], 8);
  u.set([...up, W.zentriert], 12);
  u.set([...fwd, W.rotZ * Math.PI / 180], 16);
  u.set([...sun, W.sunS], 20);
  u.set([W.R, W.rampT, W.mixF, W.invert], 24);
  u.set([W.hue, W.sat, W.val, W.schritt], 28);
  u.set([W.dichte, W.atmD, W.atmW, W.aniso], 32);
  u.set([W.atmR, W.atmG, W.atmB, W.maxSchr], 36);
  u.set([W.pSkala, W.pNoise, W.pDist, W.pZ], 40);
  u.set([W.expo, W.multi, W.pDet, W.rampe], 44);
  u.set([st.modus, st.row0, st.rows, st.block], 48);
  u.set([st.keep ?? 1, st.cw ?? 0, st.ch ?? 0, 0], 52);
  u.set([W.schattenS, 0, 0, 0], 56);
  u.set([W.ringe, W.monde, W.ringH, W.ringTau], 60);
  u.set([W.tag, W.mondSkala, W.flausch, W.ringHell], 64);
  u.set([W.himmelHell > 0 ? (st.himmelN ?? 0) : 0, W.himmelDreh * Math.PI / 180, W.himmelNeig * Math.PI / 180, W.himmelHell], 68);
  u.set([W.himmelSterne, W.ringIn, W.ringOut, W.ringOp], 72);
  u.set([W.ringR, W.ringG, W.ringB, 0.6], 76);
  return u;
}
// Kino-Uniform Q (4 vec4)
// Letterbox nur bei Querformat (bei fast quadratischen oder hohen Fenstern wäre der Streifen winzig)
export function schreibeQ(W, frame, aspekt = 2) {
  return new Float32Array([W.bloom, W.bloomS, W.korn, W.vign, W.chroma, aspekt >= 1.5 ? W.format : 0, W.sterne, W.grade, frame, W.kontrast, 0, 0, 0, 0, 0, 0]);
}

// Grafikstufen des Rechenkerns (Tabelle QUALITY aus procedural-planets src/gas/zustand.ts): [Farbstoff-Gitter, Geschwindigkeits-Gitter, Partikel]
export const STUFEN = { 1: [1024, 128, 983040], 2: [768, 128, 1048576], 3: [2048, 256, 983040], 4: [2560, 256, 4489216] };
