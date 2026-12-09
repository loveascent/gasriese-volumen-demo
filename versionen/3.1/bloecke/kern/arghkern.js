const JUPITER = {
  name: "Jupiter",
  wind: [
    [-90, 0],
    [-72, 15],
    [-66, -10],
    [-62, 25],
    [-57, -15],
    [-53, 30],
    [-47, -10],
    [-43, 35],
    [-39, -25],
    [-33, 45],
    [-29, -30],
    [-26, 55],
    [-20, -60],
    [-17, 10],
    [-7, 140],
    [0, 90],
    [7, 125],
    [15, -10],
    [17, -30],
    [21, 60],
    [23.5, 160],
    [27, 0],
    [31, 40],
    [35, -20],
    [39, 30],
    [43, -10],
    [48, 25],
    [52, -15],
    [56, 30],
    [60, -10],
    [66, 20],
    [72, 5],
    [90, 0]
  ],
  bands: [
    [-90, "#586572"],
    [-70, "#6f7784"],
    [-58, "#8a8176"],
    [-48, "#a4917b"],
    [-40, "#c8b69c"],
    [-33, "#9e7b5c"],
    [-28, "#d9ccb4"],
    [-22, "#ece2cf"],
    [-18, "#a87651"],
    [-12, "#8e5c3d"],
    [-7, "#c9a37f"],
    [-3, "#efe5d1"],
    [3, "#e8d9bd"],
    [8, "#b98c62"],
    [12, "#8a5535"],
    [17, "#a06a45"],
    [20, "#eadfc9"],
    [24, "#b98d68"],
    [28, "#dccdb1"],
    [33, "#a8896a"],
    [40, "#c7b89f"],
    [50, "#998c7c"],
    [62, "#7c7b80"],
    [75, "#646d7a"],
    [90, "#56616e"]
  ],
  storms: [
    { name: "Großer Roter Fleck", lat: -22.5, lon: 0, radius: 9, kind: "anticyclone", color: "#b8472a", strength: 0.9 },
    { name: "Oval BA", lat: -33, lon: 70, radius: 4, kind: "anticyclone", color: "#d8a58a", strength: 0.6 },
    { name: "Weißes Oval", lat: -41, lon: 150, radius: 2.5, kind: "anticyclone", color: "#f2ede2", strength: 0.5 },
    { name: "Weißes Oval", lat: -41, lon: 200, radius: 2.5, kind: "anticyclone", color: "#f2ede2", strength: 0.5 },
    { name: "Braune Barke", lat: 15, lon: 250, radius: 3, kind: "cyclone", color: "#6e4128", strength: 0.4 },
    { name: "Nordpol-Zyklon", lat: 84, lon: 0, radius: 5, kind: "cyclone", color: "#5f6d7d", strength: 0.5 },
    { name: "Südpol-Zyklon", lat: -85, lon: 0, radius: 5, kind: "cyclone", color: "#5f6d7d", strength: 0.5 }
  ],
  oblateness: 0.0649,
  tilt: 3.1,
  rotationHours: 9.93,
  cloud: "#efe8da",
  atmosphere: "#8fb2e0",
  atmosphereStrength: 0.35,
  rings: null,
  facts: { diameterKm: 142984, distanceAU: 5.2, yearDays: 4333, tempC: -108, gravity: 24.8, moons: 95, windMs: 150, clouds: ["Ammoniak-Eis, Ammoniumhydrogensulfid, Wasser", "ammonia ice, ammonium hydrosulfide, water"] },
  tune: { turbulence: 0.4, convection: 0.8, bandWobble: 0.6, stormTint: 1.6, relief: 0.35 }
};
const SATURN = {
  name: "Saturn",
  wind: [
    [-90, 0],
    [-78, 100],
    [-70, 0],
    [-62, 50],
    [-55, -20],
    [-45, 80],
    [-38, 0],
    [-30, 120],
    [-20, 300],
    [-10, 420],
    [0, 450],
    [10, 420],
    [20, 300],
    [30, 120],
    [38, 0],
    [45, 80],
    [55, -20],
    [62, 50],
    [70, 0],
    [78, 120],
    [90, 0]
  ],
  bands: [
    [-90, "#6f7a86"],
    [-70, "#a59a82"],
    [-50, "#cdb994"],
    [-35, "#dcc9a3"],
    [-20, "#e6d4ad"],
    [-8, "#ecdcb6"],
    [0, "#f0e2bf"],
    [8, "#e8d5ac"],
    [20, "#dcc59c"],
    [32, "#cfb58c"],
    [45, "#c8b393"],
    [60, "#b6a88f"],
    [74, "#8f9296"],
    [90, "#6c7886"]
  ],
  storms: [
    { name: "Nordpolar-Wirbel", lat: 88, lon: 0, radius: 4, kind: "cyclone", color: "#7d8a8f", strength: 0.3 },
    { name: "Weißer Fleck", lat: 42, lon: 90, radius: 3, kind: "anticyclone", color: "#f3ead6", strength: 0.3 }
  ],
  oblateness: 0.098,
  tilt: 26.7,
  rotationHours: 10.66,
  cloud: "#f4ecd8",
  atmosphere: "#d9c8a0",
  atmosphereStrength: 0.25,
  rings: { inner: 1.24, outer: 2.27, color: "#d8c7a4", opacity: 0.9 },
  facts: { diameterKm: 120536, distanceAU: 9.58, yearDays: 10759, tempC: -139, gravity: 10.4, moons: 274, windMs: 500, clouds: ["Ammoniak-Eis", "ammonia ice"] },
  tune: { turbulence: 0.35, convection: 0.25, bandWobble: 0.6, stormTint: 0.4, relief: 0.1 }
};
const NEPTUN = {
  name: "Neptun",
  wind: [
    [-90, 0],
    [-70, 250],
    [-50, 150],
    [-30, -100],
    [-15, -300],
    [0, -400],
    [15, -300],
    [30, -100],
    [50, 150],
    [70, 250],
    [90, 0]
  ],
  bands: [
    [-90, "#2b4f9e"],
    [-65, "#3c68c4"],
    [-45, "#3563be"],
    [-25, "#4a7bd6"],
    [-10, "#3a6bc8"],
    [0, "#4677d2"],
    [15, "#3e6fcc"],
    [35, "#4a7ad4"],
    [55, "#3563c0"],
    [75, "#2f58ad"],
    [90, "#284c98"]
  ],
  storms: [
    { name: "Großer Dunkler Fleck", lat: -20, lon: 0, radius: 7, kind: "anticyclone", color: "#1a2f70", strength: 0.7 },
    { name: "Begleitwolke", lat: -26, lon: 8, radius: 2.5, kind: "anticyclone", color: "#e6eefc", strength: 0.3 },
    { name: "Scooter", lat: -42, lon: 120, radius: 2.5, kind: "anticyclone", color: "#d9e4f8", strength: 0.4 },
    { name: "Dunkler Fleck 2", lat: -55, lon: 220, radius: 3.5, kind: "anticyclone", color: "#213a80", strength: 0.5 }
  ],
  oblateness: 0.0171,
  tilt: 28.3,
  rotationHours: 16.11,
  cloud: "#f2f6ff",
  atmosphere: "#7fb0ff",
  atmosphereStrength: 0.5,
  rings: null,
  facts: { diameterKm: 49528, distanceAU: 30.07, yearDays: 60190, tempC: -201, gravity: 11.2, moons: 16, windMs: 580, clouds: ["Methan-Eis", "methane ice"] },
  tune: { turbulence: 0.5, convection: 1.6, bandWobble: 0.7, stormTint: 0.8, relief: 0.6 }
};
const URANUS = {
  name: "Uranus",
  wind: [
    [-90, 0],
    [-60, 200],
    [-30, 60],
    [-15, -50],
    [0, -80],
    [15, -50],
    [30, 60],
    [60, 240],
    [90, 0]
  ],
  bands: [
    [-90, "#b9e4ea"],
    [-60, "#a9dbe3"],
    [-30, "#9fd3dd"],
    [0, "#9ccfda"],
    [30, "#a2d5de"],
    [55, "#b3dee6"],
    [75, "#c8e9ee"],
    [90, "#d2edf1"]
  ],
  storms: [
    { name: "Heller Fleck", lat: 30, lon: 60, radius: 3, kind: "anticyclone", color: "#e4f5f7", strength: 0.3 }
  ],
  oblateness: 0.0229,
  tilt: 97.8,
  rotationHours: 17.24,
  cloud: "#f0fbfc",
  atmosphere: "#bff0ff",
  atmosphereStrength: 0.45,
  rings: { inner: 1.64, outer: 2, color: "#6d7478", opacity: 0.25 },
  facts: { diameterKm: 51118, distanceAU: 19.19, yearDays: 30687, tempC: -195, gravity: 8.7, moons: 29, windMs: 250, clouds: ["Methan-Eis", "methane ice"], note: ["liegt auf der Seite (98° Neigung), dreht rückläufig", "lies on its side (98° tilt), spins retrograde"] },
  tune: { turbulence: 0.2, convection: 0.6, bandWobble: 0.4, stormTint: 0.4, relief: 0.4 }
};
const HEISSER_JUPITER = {
  name: "Heißer Jupiter",
  wind: [
    [-90, 0],
    [-60, -200],
    [-30, 300],
    [-10, 1500],
    [0, 2e3],
    [10, 1500],
    [30, 300],
    [60, -200],
    [90, 0]
  ],
  bands: [
    [-90, "#2a1410"],
    [-60, "#4a1d12"],
    [-35, "#7a2e14"],
    [-15, "#b0481a"],
    [0, "#d8732a"],
    [15, "#a8431a"],
    [35, "#6e2912"],
    [60, "#43190f"],
    [90, "#26120e"]
  ],
  storms: [
    { name: "Heißer Fleck", lat: 0, lon: 30, radius: 14, kind: "anticyclone", color: "#ffb45a", strength: 0.3 }
  ],
  oblateness: 0.01,
  tilt: 0,
  rotationHours: 72,
  cloud: "#ffcf8a",
  atmosphere: "#ff9a5a",
  atmosphereStrength: 0.4,
  rings: null,
  facts: { diameterKm: 163e3, distanceAU: 0.031, yearDays: 2.2, tempC: 1200, gravity: 21, moons: 0, windMs: 2400, clouds: ["Silikate (Glasregen)", "silicates (glass rain)"], locked: true, note: ["Werte wie HD 189733 b", "values like HD 189733 b"] },
  tune: { turbulence: 0.8, convection: 0.2, bandWobble: 1.2, stormTint: 0.5, relief: 0.15 }
};
function hexToLinear(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => Math.pow(v / 255, 2.2));
  return [c[0], c[1], c[2]];
}
function sampleCurve(stops, lat, lerp) {
  if (lat <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    if (lat <= stops[i][0]) {
      const [la, a] = stops[i - 1];
      const [lb, b] = stops[i];
      const t2 = (lat - la) / (lb - la);
      return lerp(a, b, t2 * t2 * (3 - 2 * t2));
    }
  }
  return stops[stops.length - 1][1];
}
const TABLE = 64;
function windTable(p) {
  const peak = Math.max(...p.wind.map(([, v]) => Math.abs(v)));
  const out = new Float32Array(TABLE);
  for (let i = 0; i < TABLE; i++) {
    const lat = -90 + 180 * i / (TABLE - 1);
    out[i] = sampleCurve(p.wind, lat, (a, b, t2) => a + (b - a) * t2) / peak;
  }
  return out;
}
function bandTable(p, contrast) {
  const stops = p.bands.map(([lat, hex]) => [lat, hexToLinear(hex)]);
  const rows = [];
  const mean = [0, 0, 0];
  for (let i = 0; i < TABLE; i++) {
    const lat = -90 + 180 * i / (TABLE - 1);
    const c = sampleCurve(stops, lat, (a, b, t2) => [a[0] + (b[0] - a[0]) * t2, a[1] + (b[1] - a[1]) * t2, a[2] + (b[2] - a[2]) * t2]);
    rows.push(c);
    for (let k = 0; k < 3; k++) mean[k] += c[k] / TABLE;
  }
  const out = new Float32Array(TABLE * 4);
  rows.forEach((c, i) => {
    for (let k = 0; k < 3; k++) out[i * 4 + k] = Math.max(0, mean[k] + (c[k] - mean[k]) * contrast);
    out[i * 4 + 3] = 1;
  });
  return out;
}
async function bandsFromImage(file2) {
  const bmp = await createImageBitmap(file2);
  const w = 256, h = Math.max(64, Math.round(256 * bmp.height / bmp.width));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(bmp, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h).data;
  const lum = (i) => 0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2];
  const rowHasPlanet = (y) => {
    let n = 0;
    for (let x = 0; x < w; x++) if (lum((y * w + x) * 4) > 18) n++;
    return n > w * 0.02;
  };
  let top = 0, bottom = h - 1;
  while (top < h - 1 && !rowHasPlanet(top)) top++;
  while (bottom > top && !rowHasPlanet(bottom)) bottom--;
  const out = [];
  for (let k = 0; k < TABLE; k++) {
    const lat = 90 - 180 * k / (TABLE - 1);
    const y = Math.round(top + (bottom - top) * k / (TABLE - 1));
    let x0 = 0, x1 = w - 1;
    while (x0 < w - 1 && lum((y * w + x0) * 4) <= 18) x0++;
    while (x1 > x0 && lum((y * w + x1) * 4) <= 18) x1--;
    const mid = (x0 + x1) / 2, half = Math.max(1, (x1 - x0) * 0.2);
    let r = 0, gg = 0, b = 0, n = 0;
    for (let x = Math.floor(mid - half); x <= Math.ceil(mid + half); x++) {
      const i = (y * w + Math.min(w - 1, Math.max(0, x))) * 4;
      r += px[i];
      gg += px[i + 1];
      b += px[i + 2];
      n++;
    }
    const to = (v) => Math.round(v / n).toString(16).padStart(2, "0");
    out.push([lat, `#${to(r)}${to(gg)}${to(b)}`]);
  }
  return out.reverse();
}
function newSeed() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] || 1;
}
function randomPreset(seed, opts = {}) {
  let st = seed >>> 0;
  const rnd = () => {
    st = st + 1831565813 >>> 0;
    let t2 = st;
    t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
    t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
    return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
  };
  const range2 = (a, b) => a + (b - a) * rnd();
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const hsl = (h, sat, l) => {
    h = (h % 360 + 360) % 360;
    const a = sat * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h / 30) % 12;
      return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    const to = (v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0");
    return `#${to(f(0))}${to(f(8))}${to(f(4))}`;
  };
  const families = [
    { name: "jovian", hue: [20, 45], sat: [0.25, 0.55], zoneL: [0.78, 0.9], beltL: [0.35, 0.55], bands: [10, 18], eq: 1, jet: [40, 160], contrast: 1, atmoSat: 0.4 },
    { name: "saturnian", hue: [35, 55], sat: [0.2, 0.4], zoneL: [0.75, 0.88], beltL: [0.6, 0.72], bands: [8, 14], eq: 3, jet: [30, 120], contrast: 0.5, atmoSat: 0.3 },
    { name: "ice", hue: [185, 230], sat: [0.35, 0.65], zoneL: [0.55, 0.75], beltL: [0.4, 0.6], bands: [4, 9], eq: -2, jet: [60, 250], contrast: 0.6, atmoSat: 0.6 },
    { name: "hot", hue: [0, 30], sat: [0.55, 0.85], zoneL: [0.45, 0.65], beltL: [0.15, 0.3], bands: [5, 10], eq: 6, jet: [100, 400], contrast: 1.2, atmoSat: 0.8 },
    { name: "exotic", hue: [0, 360], sat: [0.3, 0.7], zoneL: [0.6, 0.85], beltL: [0.25, 0.5], bands: [6, 20], eq: 0, jet: [30, 200], contrast: 1, atmoSat: 0.6 }
  ];
  const rolled = pick(families);
  const fam = families.find((f) => f.name === opts.family) ?? rolled;
  const hue = range2(fam.hue[0], fam.hue[1]);
  const accentHue = hue + pick([30, 60, 150, 180, 210, -40]);
  const nbRolled = Math.round(range2(fam.bands[0], fam.bands[1]));
  const nb = opts.bands && opts.bands >= 2 ? Math.round(opts.bands) : nbRolled;
  const widths = Array.from({ length: nb }, () => range2(0.4, 1.6));
  const total = widths.reduce((x, y) => x + y, 0);
  const edges = [-90];
  for (const w of widths) edges.push(edges[edges.length - 1] + 180 * w / total);
  edges[edges.length - 1] = 90;
  const bands = [];
  for (let i = 0; i < nb; i++) {
    const mid = (edges[i] + edges[i + 1]) / 2;
    const polar = Math.pow(Math.abs(mid) / 90, 2);
    const zone = i % 2 === 0;
    let h = hue + range2(-12, 12);
    if (rnd() < 0.12) h = accentHue;
    const l = zone ? range2(fam.zoneL[0], fam.zoneL[1]) : range2(fam.beltL[0], fam.beltL[1]);
    const c = hsl(h + polar * range2(-40, 60), range2(fam.sat[0], fam.sat[1]) * (1 - 0.5 * polar), l * (1 - 0.25 * polar));
    bands.push([mid, c]);
  }
  bands.unshift([-90, hsl(hue + 180 * range2(0, 0.4), 0.2, range2(0.3, 0.5))]);
  bands.push([90, hsl(hue + 180 * range2(0, 0.4), 0.2, range2(0.3, 0.5))]);
  const wind = [[-90, 0]];
  for (let i = 1; i < nb; i++) {
    const lat = edges[i];
    const sign = i % 2 === 0 ? 1 : -1;
    const cos = Math.cos(lat * Math.PI / 180);
    const eqPart = fam.eq * 60 * Math.exp(-Math.pow(lat / range2(12, 30), 2));
    wind.push([lat, sign * range2(fam.jet[0], fam.jet[1]) * (0.4 + 0.6 * cos) + eqPart]);
  }
  wind.push([90, 0]);
  const storms = [];
  const stormMode = opts.storms ?? "auto";
  if (stormMode !== "none" && (rnd() < 0.6 || stormMode === "many")) {
    const lat = range2(-35, 35);
    storms.push({
      name: "Großer Fleck",
      lat,
      lon: range2(0, 360),
      radius: range2(5, 11),
      kind: "anticyclone",
      color: pick([hsl(accentHue, 0.6, 0.45), hsl(hue - 20, 0.7, 0.4), hsl(hue, 0.15, 0.9), hsl(hue + 200, 0.5, 0.25)]),
      strength: range2(0.6, 1)
    });
  }
  const smallRolled = Math.floor(range2(0, 9));
  const small = stormMode === "none" ? 0 : stormMode === "few" ? Math.min(smallRolled, 3) : stormMode === "many" ? smallRolled + 8 : smallRolled;
  for (let i = 0; i < small; i++) {
    const anti = rnd() < 0.7;
    storms.push({
      name: anti ? "Oval" : "Barke",
      lat: range2(-70, 70),
      lon: range2(0, 360),
      radius: range2(1.5, 4.5),
      kind: anti ? "anticyclone" : "cyclone",
      color: anti ? hsl(hue, 0.15, range2(0.85, 0.95)) : hsl(hue, 0.5, range2(0.2, 0.35)),
      strength: range2(0.3, 0.7)
    });
  }
  const tilt = rnd() < 0.08 ? range2(60, 100) : range2(0, 35);
  const ringRoll = rnd();
  const wantRings = opts.rings === "yes" || opts.rings !== "no" && ringRoll < 0.4;
  const rings = wantRings ? (() => {
    const inner = range2(1.2, 1.7);
    return { inner, outer: inner + range2(0.25, 1.3), color: hsl(hue + range2(-30, 30), range2(0.05, 0.3), range2(0.4, 0.8)), opacity: range2(0.15, 0.9) };
  })() : null;
  const oblateness = range2(5e-3, 0.12), rotationHours = range2(7, 30);
  const cloud = hsl(hue + range2(-20, 20), 0.2, range2(0.88, 0.97));
  const atmosphere = hsl(fam.name === "hot" ? range2(10, 30) : hue + range2(150, 210), fam.atmoSat, 0.7), atmosphereStrength = range2(0.2, 0.6);
  const tune = { turbulence: range2(0.2, 0.8), convection: range2(0, 1.5), bandWobble: range2(0.3, 1.2), stormTint: range2(0.6, 2), relief: range2(0.1, 0.5) };
  const dia = { jovian: [11e4, 16e4], saturnian: [95e3, 13e4], ice: [4e4, 6e4], hot: [12e4, 22e4], exotic: [3e4, 22e4] };
  const au = fam.name === "hot" ? range2(0.02, 0.08) : fam.name === "ice" ? range2(12, 45) : range2(2, 15);
  const diameterKm = Math.round(range2(dia[fam.name][0], dia[fam.name][1]) / 100) * 100;
  const tempC = Math.round(255 / Math.sqrt(au) - 273 + range2(-20, 20) + (fam.name === "hot" ? 300 : 0));
  const clouds = tempC > 700 ? ["Silikate, Eisen", "silicates, iron"] : tempC > 0 ? ["Wasser, Salze", "water, salts"] : tempC > -150 ? ["Ammoniak-Eis", "ammonia ice"] : ["Methan-Eis", "methane ice"];
  const facts = {
    diameterKm,
    distanceAU: +au.toFixed(au < 1 ? 3 : 2),
    yearDays: +(365.25 * Math.pow(au, 1.5)).toFixed(1),
    tempC,
    gravity: +(24.8 * (diameterKm / 142984) * range2(0.6, 1.4)).toFixed(1),
    moons: fam.name === "hot" ? 0 : Math.floor(range2(0, 120)),
    windMs: Math.round(range2(fam.jet[0], fam.jet[1]) * 2),
    clouds,
    locked: fam.name === "hot"
  };
  return {
    name: `Zufall #${seed.toString(16).padStart(8, "0")}`,
    wind,
    bands,
    storms,
    oblateness,
    tilt,
    rotationHours: fam.name === "hot" ? facts.yearDays * 24 : rotationHours,
    facts,
    cloud,
    atmosphere,
    atmosphereStrength,
    rings,
    tune
  };
}
const presets = [JUPITER, SATURN, NEPTUN, URANUS, HEISSER_JUPITER];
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
function initial() {
  try {
    const saved = localStorage.getItem("fgp-lang");
    if (saved === "en" || saved === "de") return saved;
  } catch {
  }
  return (navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en";
}
let lang = initial();
function setLang(l) {
  lang = l;
  try {
    localStorage.setItem("fgp-lang", l);
  } catch {
  }
  document.documentElement.lang = l;
}
const t = (de, en) => lang === "de" ? de : en;
const KETTE_STANDARD = { fxUp: "off", fxScale: 0.67, fxAA: "off", fxSharpOn: false, fxSharp: 0.5, fxDither: false, fxCap: "0" };
const zuFrueh = (cap, jetzt, letzte) => Number(cap) > 0 && jetzt - letzte < 1e3 / Number(cap) - 0.8;
function deckelRegler(p) {
  return p.select(
    "fxCap",
    t("Bildrate: Deckel", "Frame rate: cap"),
    [["0", t("Aus", "Off")], ["30", "30 fps"], ["60", "60 fps"], ["120", "120 fps"]],
    t("Zeichnet höchstens so viele Bilder je Sekunde. Spart Strom und Wärme; macht nichts schneller.", "Draws at most this many frames per second. Saves power and heat; makes nothing faster.")
  );
}
function ketteRegler(p, extra = {}) {
  p.select(
    "fxUp",
    t("Hochskalieren", "Upscaling"),
    [["off", t("Aus", "Off")], ["linear", "Bilinear"], ["cubic", t("Bikubisch (Catmull-Rom)", "Bicubic (Catmull-Rom)")], ["lanczos", "Lanczos-2"], ["edge", t("Kantenadaptiv (wie FSR 1, eigene Fassung)", "Edge-adaptive (like FSR 1, own version)")], ...extra.up ?? []],
    t(
      "Zeichnet mit der internen Renderskala und rechnet das Bild auf die Fensterauflösung um. Spart Pixel-Arbeit, kostet Schärfe. Kantenadaptiv folgt der Beschreibung von AMDs FSR 1, ist aber eine eigene Umsetzung und nicht identisch. Gut mit Schärfen und Kantenglättung.",
      "Renders at the internal scale and resamples to window resolution. Saves pixel work, costs sharpness. Edge-adaptive follows the description of AMD FSR 1 but is our own, non-identical implementation. Works well with sharpening and anti-aliasing."
    )
  ).range(
    "fxScale",
    t("Hochskalieren: Renderskala", "Upscaling: render scale"),
    0.33,
    2,
    0.01,
    t("Anteil der Pixel je Kante, der wirklich gerechnet wird. 0,67 ≈ 44 % der Pixel. Über 1 = Supersampling (SSAA) mit Herunterfiltern.", "Share of pixels per edge that is really shaded. 0.67 ≈ 44 % of the pixels. Above 1 = supersampling (SSAA) with downfiltering."),
    (v) => `${Math.round(v * 100)} %`
  ).select(
    "fxAA",
    t("Kanten: Glättung", "Edges: anti-aliasing"),
    [["off", t("Aus", "Off")], ["fxaa", t("FXAA-Verfahren", "FXAA method")], ["mlaa", t("Morphologisch (MLAA, wie SMAA ohne Diagonalen)", "Morphological (MLAA, like SMAA without diagonals)")], ...extra.aa ?? []],
    t(
      "FXAA: ein Durchgang, glättet auch Schattierungs-Kanten, weicht feine Struktur leicht auf. Morphologisch: findet Treppenstufen und rechnet ihre Pixel-Deckung aus, schont Flächen. Beide eigene Umsetzungen der veröffentlichten Verfahren.",
      "FXAA: one pass, also smooths shading edges, slightly softens fine detail. Morphological: finds stair steps and computes their pixel coverage, keeps flat areas. Both are own implementations of the published methods."
    )
  ).toggle("fxSharpOn", t("Kanten: Schärfen", "Edges: sharpen"), t("Kontrastadaptives Schärfen nach der CAS-Beschreibung von AMD (eigene Umsetzung). Holt Schärfe nach dem Hochskalieren oder der zeitlichen Glättung zurück.", "Contrast-adaptive sharpening after AMD’s CAS description (own implementation). Restores crispness after upscaling or temporal AA.")).range("fxSharp", t("Kanten: Schärfe-Stärke", "Edges: sharpen amount"), 0, 1, 0.05, t("0 = mild, 1 = am stärksten.", "0 = mild, 1 = strongest."), (v) => v.toFixed(2));
  if (extra.dither) p.toggle("fxDither", t("Dithering (gegen Farbstreifen)", "Dithering (against banding)"), t("Rechnet das Bild feiner und mischt vor der Rundung auf 8 Bit ein halbes Stufen-Rauschen dazu. Nimmt Streifen aus dunklen Verläufen. Kein Gewinn an Bildrate.", "Renders in higher precision and adds half a step of noise before rounding to 8 bit. Removes banding in dark gradients. No frame-rate gain."));
  return extra.deckel === false ? p : deckelRegler(p);
}
function ketteSichtbar(p, S2) {
  p.visible("fxScale", S2.fxUp !== "off");
  p.visible("fxSharp", S2.fxSharpOn);
}
const isPhone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 820;
const S$1 = {
  preset: "Jupiter",
  seed: 1,
  quality: isPhone ? "phone" : "high",
  // Rechenmodell und Darstellung, frei kombinierbar:
  flow: "fluid",
  // 'fluid' = Stable Fluids (mofu), 'curl' = Curl-Noise (jasper-r / Gaseous Giganticus)
  look: "dye",
  // 'dye' = Farbstoff, 'particles' = Partikel mit Bandfarben, 'pure' = reine Partikel (jasper-r)
  timeScale: 1,
  // Tempo: Simulationszeit pro Sekunde Echtzeit (ändert nur die Geschwindigkeit, nicht die Form)
  retro: false,
  // Drehrichtung rückläufig: spiegelt Rotation, Jets und Sturm-Drehsinn
  seamless: false,
  // nahtlos exakte Abtastung an Würfelkanten (für GPUs ohne nahtlose Cubemaps)
  paused: false,
  autoQuality: true,
  // hält ≥ 60 fps: misst beim Laden, passt Auflösung an
  pixelDensity: isPhone ? 1 : 1.25,
  // Render-Pixel pro CSS-Pixel (über 1 = Supersampling)
  // Fluid
  velRes: 128,
  iterations: 24,
  bfecc: true,
  jetStrength: 0.06,
  jetRelax: 0.25,
  omega: 0.4,
  turbulence: 0.6,
  turbScale: 4,
  confinement: 6,
  // Look von v0.1 (vom Urheber auf Hardware bestätigt)
  drag: 0.02,
  // Curl-Noise
  curlStrength: 0.5,
  curlFreq: 4,
  curlSpeed: 0.04,
  curlOctaves: 4,
  curlRes: isPhone ? 256 : 384,
  vortexCount: 32,
  vortexStrength: 1,
  // Partikel
  particles: isPhone ? 262144 : 1048576,
  lifetime: 6,
  opacity: 0.35,
  blur: 0.12,
  fade: 0.05,
  // Partikel-Schiene: Verblassen zur Mittelfarbe (1/s)
  viewFocus: 0,
  // Anteil der Partikel, die im Sichtfeld geboren werden
  // Zufallsplanet
  rndFamily: "",
  rndBands: 0,
  rndStorms: "auto",
  rndRings: "auto",
  // Farbe und Stürme
  dyeRes: isPhone ? 384 : 768,
  bandRelax: 0.06,
  fineStripes: 0,
  bandWobble: 1,
  contrast: 1,
  convection: 0.8,
  storms: true,
  remember: false,
  // Modul „Zustand merken“: eingeschwungenen Zustand im Browser speichern, beim nächsten Laden sofort da
  focusStorm: true,
  // beim Start den Hauptsturm (z. B. Großer Roter Fleck) auf die Tagseite vor die Kamera drehen
  stormStrength: 1,
  stormSize: 1,
  eddyStrength: 1.5,
  // Flüssigkeit 1,5 (Vorgabe des Urhebers), Partikel 1 – siehe EDDY_BY_LOOK
  // Strudel-Stärke: Antrieb von Turbulenz, Stürmen und Wirbeln, getrennt von der Jet-Geschwindigkeit           // Größe der Stürme (Radius-Faktor), unabhängig vom Drehtempo
  stormTint: 0.6,
  stormHold: 1,
  stormSpawn: 2,
  // Vorgabe des Urhebers (war 0,3)
  kickLife: 30,
  // Vorgabe des Urhebers (war 2,5)
  // Sekunden, die ein neuer Sturm angetrieben wird, danach lebt er frei
  // Licht und Ansicht
  sunAngle: 35,
  // Relief-Module (alle aus = wie v0.4)
  reliefMulti: true,
  // mehrstufiges Relief, auf der Gasriesen-Seite an (im Sonnensystem aus, siehe neueEinstellungen)
  reliefCoarse: 1,
  // Anteil der groben Stufen (große Wirbel, Bänder)
  reliefFine: 0.3,
  // Anteil der feinen Stufe (Krümel, Partikel)
  reliefSize: 1,
  // Größe der groben Stufen
  reliefAdapt: true,
  // Schrittweite an die Pixelgröße anpassen (gegen Krabbeln/Flimmern)
  depthOn: false,
  // Tiefe aus der Physik
  depthStrength: 1,
  depthSource: "pressure",
  // 'pressure' (nur Stable Fluids) | 'vorticity' (beide Modelle)
  twilight: "off",
  // Vorgabe des Urhebers (v0.4-Streifen sah wie eine Kraterlinie aus)
  // Dämmerung: 'v04' | 'off' | 'soft'
  rimGlow: "v04",
  // Randschimmer: 'v04' | 'soft' | 'off'
  pomOn: false,
  // Parallaxe mit Eigenschatten
  pomHeight: 1,
  pomShadow: 1,
  arghOn: false,
  // Argh-Volumen (Arghanion): Haut eines Dichtefelds aus dem live Farbstoff
  arghMix: 0.054,
  // Mix-Faktor f (Wert aus dem Video)
  arghDensity: 42,
  // Dichte σ je Planetenradius (Video: 1 je Blender-Einheit, Planet ≈ 42 Einheiten)
  arghAniso: 0,
  // Anisotropie g (Principled Volume, Video: 0)
  relief: 1,
  // Flüssigkeit 1,0 (Vorgabe des Urhebers), Partikel 0,35 – siehe RELIEF_BY_LOOK
  limb: 1.15,
  atmosphere: 1,
  exposure: 0.95,
  nebula: 1,
  // Milchstraße (gemeinsamer Himmel aller Planeten-Seiten)
  stars: 1,
  spinSpeed: 0.5,
  view: 0,
  map: false,
  transparent: false,
  // Hintergrund durchsichtig (Gasriese eingebettet in eine andere Szene); aus = wie bisher
  // Grafik-Optionen „fx…“ (alle aus = wie ohne sie): Bildkette (gemeinsam mit den anderen Seiten) …
  ...KETTE_STANDARD,
  // … zeitliche Verfahren, Zwischenbilder, Fovea, Zwischenspeicher, Bildrate (src/gas/grafik/) …
  fxAlpha: 0.1,
  // Anteil des neuen Bildes bei TAA/TAAU (Salvi 2016: 10 %)
  fxDitherSteps: false,
  fxPattern: "off",
  fxGen: "off",
  fxGenN: 2,
  fxFovea: false,
  fxFoveaRadius: 0.7,
  fxFoveaScale: 0.5,
  fxSkyCache: false,
  fxBundle: false,
  fxIdle: false,
  fxTarget: "60",
  fxDynIntern: false,
  fxF16: false,
  // … und Simulation
  fxSimRate: "60",
  fxSimInterp: false,
  fxSimSplit: false,
  fxCare: "1",
  fxBind: false
};
try {
  S$1.remember = localStorage.getItem("fgp-remember") === "1";
} catch {
}
const RELIEF_BY_LOOK = { dye: 1, particles: 0.35, pure: 0.35 };
const EDDY_BY_LOOK = { dye: 1.5, particles: 1, pure: 1 };
const DEFAULTS = { ...S$1 };
function neueEinstellungen() {
  return { ...DEFAULTS, remember: false, transparent: true, nebula: 0, stars: 0, quality: "welt", autoQuality: false, reliefMulti: false };
}
const QUALITY = {
  // Startwerte vom Urheber (2026-09-28, auf Hardware ausgesucht)
  phone: { velRes: 128, dyeRes: 1024, curlRes: 256, particles: 983040, dpr: 1, iterations: 12 },
  standard: { velRes: 128, dyeRes: 768, curlRes: 384, particles: 1048576, dpr: 1.25 },
  high: { velRes: 256, dyeRes: 2048, curlRes: 768, particles: 983040, dpr: 1.75, iterations: 24, fluid: { velRes: 352, dpr: 2 } },
  ultra: { velRes: 256, dyeRes: 2560, curlRes: 1024, particles: 4489216, dpr: 4, iterations: 24 },
  // eingebettet in die Welt-Schicht: klein und schnell (nur der nächste Gasriese läuft wirklich)
  welt: { velRes: 128, dyeRes: 512, curlRes: 256, particles: 262144, dpr: 1, iterations: 16 },
  // alte Startwerte (v0.4), weiter wählbar
  phone04: { velRes: 96, dyeRes: 384, curlRes: 256, particles: 262144, dpr: 1 },
  high04: { velRes: 192, dyeRes: 1024, curlRes: 768, particles: 4194304, dpr: 1.75 },
  ultra04: { velRes: 256, dyeRes: 1536, curlRes: 1024, particles: 8388608, dpr: 2 }
};
const MAX_STORMS = 16;
const OFF_CLOUD = 32;
const OFF_CENTRE = OFF_CLOUD + 4;
const OFF_VIEW = OFF_CENTRE + 4;
const OFF_MODE = OFF_VIEW + 4;
const OFF_JETS = OFF_MODE + 4;
const OFF_BANDS = OFF_JETS + TABLE;
const OFF_STORMS = OFF_BANDS + TABLE * 4;
const OFF_INFO = OFF_STORMS + MAX_STORMS * 4;
const OFF_WEIGHT = OFF_INFO + MAX_STORMS * 4;
const SIM_FLOATS = OFF_WEIGHT + MAX_STORMS;
const RENDER_FLOATS = 16 + 4 * 16;
const DT = 1 / 60;
const WARM_STEPS = 0;
const PROBE_STEPS = 8;
const AUTO_TIERS = [[256, 1536], [192, 1024], [128, 768], [128, 512], [96, 384], [64, 256]];
const STEP_BUDGET_MS = 8;
const MAX_LOAD_MS = 5e3;
const VIEW_ONLY = /* @__PURE__ */ new Set([
  "sunAngle",
  "relief",
  "limb",
  "atmosphere",
  "exposure",
  "nebula",
  "stars",
  "spinSpeed",
  "view",
  "map",
  "paused",
  "timeScale",
  "pixelDensity",
  "autoQuality",
  "quality",
  "reliefMulti",
  "reliefCoarse",
  "reliefFine",
  "reliefSize",
  "reliefAdapt",
  "depthOn",
  "depthStrength",
  "depthSource",
  "pomOn",
  "pomHeight",
  "pomShadow",
  "arghOn",
  "arghMix",
  "arghDensity",
  "arghAniso",
  "twilight",
  "rimGlow",
  "remember",
  "focusStorm",
  "seamless"
]);
const ANSICHT = { factsOpen: false };
const canvas = document.getElementById("view") ?? document.createElement("canvas");
const statusEl = document.getElementById("status") ?? document.createElement("div");
const fpsEl = document.getElementById("fps") ?? document.createElement("div");
const loadEl = document.getElementById("loading") ?? document.createElement("div");
const loadBar = document.getElementById("load-bar") ?? document.createElement("div");
const loadNote = document.getElementById("load-note") ?? document.createElement("div");
function showLoading(on) {
  loadEl.classList.toggle("done", !on);
  if (on) loadBar.style.width = "0%";
}
function fail(msg) {
  statusEl.hidden = false;
  statusEl.innerHTML = msg;
}
function onChange(app, key) {
  app.remember();
  switch (key) {
    case "preset":
      if (app.S.preset === "Zufall") app.S.seed = newSeed();
      app.applyPreset();
      app.sky.generate(String(app.S.seed) + app.S.preset);
      app.buildUI();
      break;
    case "rndFamily":
    case "rndBands":
    case "rndStorms":
    case "rndRings":
      if (app.S.preset === "Zufall") app.applyPreset();
      break;
    case "quality": {
      app.downgrades = 0;
      app.renderScale = 1;
      app.applyQuality(true);
      app.buildUI();
      break;
    }
    case "contrast":
      app.writeTables();
      break;
    case "reliefMulti":
      app.updateVisibility();
      break;
    case "remember":
      try {
        localStorage.setItem("fgp-remember", app.S.remember ? "1" : "0");
      } catch {
      }
      if (app.S.remember && app.warm === 0) void app.saveState();
      break;
    case "fineStripes":
      app.needsDye = true;
      break;
    case "velRes":
    case "curlRes":
      app.allocVel();
      break;
    case "dyeRes":
      app.allocDye();
      break;
    case "particles":
      app.allocParticles();
      break;
    case "flow":
    case "look":
      if (key === "look") {
        const o = Object.values(EDDY_BY_LOOK);
        if (o.includes(app.S.eddyStrength)) app.S.eddyStrength = EDDY_BY_LOOK[app.S.look] ?? app.S.eddyStrength;
        if (Object.values(RELIEF_BY_LOOK).includes(app.S.relief)) app.S.relief = RELIEF_BY_LOOK[app.S.look] ?? app.S.relief;
        app.panel.refresh();
      }
      app.updateVisibility();
      app.needsDye = true;
      if (key === "look" && QUALITY[app.S.quality]?.fluid) {
        app.applyQuality(true);
        app.panel.refresh();
      }
      break;
    case "retro":
      app.usePreset(app.preset);
      app.needsInit = true;
      break;
    case "seamless":
      app.buildPipes(app.S.seamless);
      break;
    case "map":
      canvas.classList.toggle("map", app.S.map);
      break;
    case "autoQuality":
      app.renderScale = 1;
      break;
    case "pixelDensity":
      app.dpr = app.S.pixelDensity;
      break;
    case "fxCare":
      app.buildPipes(app.S.seamless);
      break;
    case "fxBind":
      app.bindungen = void 0;
      break;
  }
  if (key.startsWith("fx") || ["arghOn", "pomOn", "autoQuality", "map", "nebula", "stars"].includes(key)) app.updateVisibility();
}
function abschnittPlanet(p, k) {
  const { app, presetName } = k;
  return p.section("Planet").select(
    "preset",
    t("Vorlage", "Preset"),
    [...presets.map((p2) => [p2.name, presetName(p2.name)]), ["Zufall", t("Zufallsplanet", "Random planet")]],
    t(
      "Lädt Windprofil, Farbbänder, Stürme, Abplattung und Ringe eines Planeten. Alles sind Zahlen, keine Bilder.",
      "Loads a planet’s wind profile, colour bands, storms, oblateness and rings. All numbers, no images."
    )
  ).file(
    "image",
    t("Farben aus Bild", "Colours from image"),
    t(
      "Lade ein Planetenfoto oder eine flache Karte. Für jeden Breitengrad wird die mittlere Farbe gemessen und als Bandfarbe übernommen. Das Bild wird nicht als Textur benutzt, die Wolken entstehen weiter aus der Simulation.",
      "Load a planet photo or a flat map. The average colour of each latitude becomes that band’s colour. The image is not used as a texture; the clouds still come from the simulation."
    ),
    (f) => bandsFromImage(f).then((bands) => {
      app.preset = { ...app.preset, name: `${app.preset.name} (${t("Farben aus Bild", "colours from image")})`, bands };
      app.writeTables();
      app.needsDye = true;
      app.remember();
      app.updateInfo();
    }).catch(() => fail(t("<b>Das Bild ließ sich nicht lesen.</b> Nimm ein JPG, PNG oder WebP.", "<b>Could not read the image.</b> Use a JPG, PNG or WebP.")))
  ).buttons([
    ["btn-defaults", t("Regler zurücksetzen", "Reset controls"), () => app.resetSettings()]
  ], {
    "btn-defaults": t("Alle Regler auf die Standardwerte, Planet und Gerät bleiben.", "All controls back to defaults; planet and device stay.")
  });
}
function abschnittZufall(p, k) {
  const { app, fx } = k;
  return p.section(t("Zufallsplanet", "Random planet"), t(
    "Würfelt einen neuen Planeten. Mit den Vorgaben lenkst du den Zufall; „egal“ lässt ihn frei. Gleicher Seed und gleiche Vorgaben ergeben immer denselben Planeten.",
    "Rolls a new planet. The options steer the dice; “any” leaves them free. Same seed and same options always give the same planet."
  ), app.S.preset === "Zufall").select(
    "rndFamily",
    t("Familie", "Family"),
    [["", t("egal", "any")], ["jovian", t("jupiterartig", "Jupiter-like")], ["saturnian", t("saturnartig", "Saturn-like")], ["ice", t("Eisriese", "ice giant")], ["hot", t("heißer Jupiter", "hot Jupiter")], ["exotic", t("exotisch", "exotic")]],
    t("Bestimmt Farbraum, Bandzahl, Stärke des Äquatorjets und Stimmung.", "Sets colour range, band count, equatorial jet strength and mood.")
  ).range(
    "rndBands",
    t("Bänder", "Bands"),
    0,
    30,
    1,
    t(
      "Anzahl der Farbbänder und Jets. 0 = würfeln. Physikalisch hängt sie von Rotation, Größe und Windstärke ab (Rhines-Skala).",
      "Number of colour bands and jets. 0 = roll. Physically it depends on rotation, size and wind speed (Rhines scale)."
    ) + fx("L<sub>β</sub> = π·√(2U/β),  β = 2Ω·cos φ / R"),
    (v) => v === 0 ? t("Zufall", "roll") : String(v)
  ).select(
    "rndStorms",
    t("Stürme", "Storms"),
    [["auto", t("egal", "any")], ["none", t("keine", "none")], ["few", t("wenige", "few")], ["many", t("viele", "many")]],
    t("Wie viele Stürme die Vorlage mitbringt. Neue entstehen zusätzlich über „Neue Stürme“.", "How many storms the preset brings. More can form via “New storms”.")
  ).select("rndRings", t("Ringe", "Rings"), [["auto", t("egal", "any")], ["yes", t("ja", "yes")], ["no", t("nein", "no")]], t("Ringe erzwingen oder verbieten.", "Force or forbid rings.")).buttons([
    ["btn-seed", t("🎲 Neuer Zufallsplanet", "🎲 New random planet"), () => {
      app.S.preset = "Zufall";
      app.S.seed = newSeed();
      app.applyPreset();
      app.panel.refresh();
      app.remember();
    }]
  ]);
}
function abschnittVerfahren(p, _k) {
  return p.section(t("Verfahren", "Method"), t("Rechenmodell und Darstellung sind frei kombinierbar.", "Maths model and look can be combined freely."), true).select(
    "flow",
    t("Rechenmodell", "Maths model"),
    [["fluid", t("Stable Fluids – Strömungsphysik (mofu)", "Stable Fluids – flow physics (mofu)")], ["curl", t("Curl-Noise – Rezept (jasper-r / Gaseous Giganticus)", "Curl noise – recipe (jasper-r / Gaseous Giganticus)")]],
    t(
      "Woher der Wind kommt. Stable Fluids löst die Strömungsgleichung mit Druck, Coriolis und Wirbeln. Curl-Noise ist ein verwirbeltes Rauschfeld plus Jets und Wirbel, schnell und ohne Physik.",
      "Where the wind comes from. Stable Fluids solves the flow equation with pressure, Coriolis and vortices. Curl noise is a swirling noise field plus jets and vortices, fast and without physics."
    )
  ).select(
    "look",
    t("Darstellung", "Look"),
    [["dye", t("Flüssigkeit (Farbstoff)", "Liquid (dye)")], ["particles", t("Partikel", "Particles")], ["pure", t("Partikel rein (wie jasper-r)", "Pure particles (as jasper-r)")]],
    t(
      "Wie die Wolken dem Wind folgen. Flüssigkeit: die Farbe wird mitgeführt und kehrt zur Bandfarbe zurück. Partikel: Millionen Punkte fliegen mit dem Wind und malen die Farbe, die ebenfalls zur Bandfarbe zurückkehrt. Partikel rein: wie jasper-r, die Textur verblasst zu einer Mittelfarbe, alle Struktur kommt von den Partikeln. Jede Darstellung geht mit jedem Rechenmodell.",
      "How clouds follow the wind. Liquid: colour is carried and returns to the band colour. Particles: millions of points ride the wind and paint colour, which also returns to the band colour. Pure particles: as in jasper-r, the texture fades to one mean colour and all structure comes from the particles. Every look works with every maths model."
    )
  );
}
function abschnittZeit(p, k) {
  const { fx } = k;
  return p.section(t("Zeit und Drehung", "Time and spin"), void 0, true).range(
    "timeScale",
    t("Tempo", "Tempo"),
    0.05,
    32,
    0.05,
    t(
      "Wie schnell die Zeit läuft. Ändert nur die Geschwindigkeit, nie die Form: Unter 1 werden die Schritte kleiner (flüssig, gleiche Physik), über 1 werden mehr Schritte gerechnet. Tipp: Jet-Stärke hoch (große, richtige Wirbel) und Tempo runter (planetar langsam).",
      "How fast time runs. Changes only speed, never shape: below 1 the steps get smaller (smooth, same physics), above 1 more steps are computed. Tip: raise jet strength (big, correct vortices) and lower tempo (slow like a planet)."
    ) + fx(t("Δt = 1/60 s · min(Tempo, 1),  Schritte/s = 60 · max(Tempo, 1)", "Δt = 1/60 s · min(tempo, 1),  steps/s = 60 · max(tempo, 1)")),
    (v) => `${v.toFixed(2)}×`
  ).range(
    "spinSpeed",
    t("Drehgeschwindigkeit", "Spin speed"),
    0,
    10,
    0.05,
    t(
      "Sichtbare Eigendrehung, läuft in Simulationszeit (Zeitraffer beschleunigt sie mit). 1 = Tempo passend zur Tageslänge der Vorlage. Ändert nur die Ansicht, nicht die Physik.",
      "Visible spin, runs in simulation time (time lapse speeds it up too). 1 = matches the preset’s day length. Affects the view only, not the physics."
    ),
    (v) => `${v.toFixed(2)}×`
  ).toggle(
    "retro",
    t("Rückläufige Drehung", "Retrograde spin"),
    t(
      "Dreht Planet und Physik andersherum (wie Venus). Dann drehen Zyklone auf der Nordhalbkugel im Uhrzeigersinn, alle Jets und Stürme spiegeln sich. Normal (aus): von Norden gesehen gegen den Uhrzeigersinn, Nord-Zyklone gegen den Uhrzeigersinn, Süd-Zyklone im Uhrzeigersinn. (Bei Toiletten ist Coriolis dagegen viel zu schwach: Ro ≈ 1000.)",
      "Spins planet and physics the other way (like Venus). Then northern cyclones turn clockwise, and all jets and storms are mirrored. Normal (off): counter-clockwise seen from the north, northern cyclones counter-clockwise, southern ones clockwise. (For toilets Coriolis is far too weak: Ro ≈ 1000.)"
    ) + fx(t("Ω → −Ω,  U(φ) → −U(φ),  Drehsinn → −Drehsinn", "Ω → −Ω,  U(φ) → −U(φ),  spin → −spin"))
  );
}
function abschnittWind(p, k) {
  const { app, f2, f3, fx } = k;
  return p.section(t("Wind", "Wind"), t("Jet-Stärke wirkt in beiden Rechenmodellen, die übrigen Regler bei Stable Fluids. Die Gleichung (2D, inkompressibel, auf der Kugel):", "Jet strength applies to both maths models, the other controls to Stable Fluids. The equation (2D, incompressible, on the sphere):"), true).custom(app.formulaNote(t("∂u/∂t + (u·∇)u = −∇p − f k̂×u + F<sub>Jet</sub> + F<sub>Sturm</sub> + ε·F<sub>Wirbel</sub> − r·u,   ∇·u = 0", "∂u/∂t + (u·∇)u = −∇p − f k̂×u + F<sub>jet</sub> + F<sub>storm</sub> + ε·F<sub>vortex</sub> − r·u,   ∇·u = 0"))).range(
    "jetStrength",
    t("Jet-Geschwindigkeit", "Jet speed"),
    0,
    0.5,
    2e-3,
    t(
      "Wie schnell die Ost-West-Bänder strömen (Planetenradien pro Sekunde). Nur die Bänder: wie kräftig die Strudel angetrieben werden, stellst du getrennt unter „Strudel-Stärke“ ein, wie schnell alles abläuft unter „Tempo“.",
      "How fast the east–west bands flow (planet radii per second). Bands only: how strongly eddies are driven is set separately under “Eddy strength”, how fast everything runs under “Tempo”."
    ) + fx(t("U(φ) = U<sub>max</sub> · Profil(φ)", "U(φ) = U<sub>max</sub> · profile(φ)")),
    f3
  ).range(
    "eddyStrength",
    t("Strudel-Stärke", "Eddy strength"),
    0,
    10,
    0.05,
    t(
      "Antrieb aller Strudel: Turbulenz, Stürme, Curl-Noise und Wirbel. Unabhängig von der Jet-Geschwindigkeit, so kannst du ruhige Bänder mit kräftigen Strudeln kombinieren oder umgekehrt. 1 = wie bisher bei Jet-Geschwindigkeit 0,06.",
      "Drive of all eddies: turbulence, storms, curl noise and vortices. Independent of jet speed, so calm bands can go with strong eddies or the other way round. 1 = as before at jet speed 0.06."
    ) + fx(t("Antrieb = 0,06 · Strudel-Stärke", "drive = 0.06 · eddy strength")),
    (v) => `${v.toFixed(2)}×`
  ).range(
    "jetRelax",
    t("Jet-Rückstellung", "Jet restoring"),
    0,
    5,
    0.01,
    t(
      "Zieht nur das Breitenkreis-Mittel des Ostwinds zum Windprofil zurück; Wirbel bleiben frei. 0 = die Bänder zerfallen mit der Zeit.",
      "Pulls only the latitude-circle mean of the east wind back to the profile; vortices stay free. 0 = bands decay over time."
    ) + fx("u += ê<sub>E</sub> · (U(φ) − ⟨u·ê<sub>E</sub>⟩<sub>φ</sub>) · k·Δt"),
    f2
  ).range(
    "omega",
    t("Coriolis (Rotation)", "Coriolis (rotation)"),
    0,
    30,
    0.05,
    t(
      "Planetenrotation Ω in der Strömungsgleichung. Wirksam ist vor allem ihr Nord-Süd-Gefälle β: es erzeugt Rossby-Wellen und ordnet Turbulenz zu Bändern. Das Verhältnis Wind zu Rotation (Rossby-Zahl) entscheidet, ob es wie eine Teetasse (groß) oder wie ein Planet (klein) aussieht: Jupiter hat Ro ≈ 0,01 bis 0,1, Standard 0,4 ergibt Ro ≈ 0,15 im großen Maßstab.",
      "Planet rotation Ω in the flow equation. What matters most is its north–south gradient β: it creates Rossby waves and organises turbulence into bands. The ratio of wind to rotation (Rossby number) decides whether it looks like a teacup (large) or a planet (small): Jupiter has Ro ≈ 0.01 to 0.1; the default 0.4 gives Ro ≈ 0.15 at planet scale."
    ) + fx("u′ = u·cos a + (p×u)·sin a,  a = −2Ω·sin φ·Δt;  Ro = U / (2Ω·L)"),
    f2
  ).range(
    "turbulence",
    t("Turbulenz", "Turbulence"),
    0,
    10,
    0.01,
    t(
      "Kleine, langsam wandernde Anstöße (divergenzfreies Rauschen). Sie lösen die Scherinstabilitäten an den Jet-Rändern aus.",
      "Small, slowly drifting kicks (divergence-free noise). They trigger shear instabilities at jet edges."
    ) + fx(t("u += (p × ∇ψ<sub>Rauschen</sub>) · Stärke · Δt", "u += (p × ∇ψ<sub>noise</sub>) · strength · Δt")),
    f2
  ).range(
    "turbScale",
    t("Turbulenz-Größe", "Turbulence scale"),
    0.2,
    40,
    0.1,
    t("Frequenz des Anstoß-Rauschens: klein = wenige große Wirbel, groß = viele feine.", "Frequency of the kick noise: low = a few big eddies, high = many fine ones."),
    (v) => v.toFixed(1)
  ).range(
    "confinement",
    t("Wirbelverstärkung", "Vorticity confinement"),
    0,
    20,
    0.05,
    t(
      "Gibt Wirbeln die Energie zurück, die das grobe Gitter wegschmiert, vor allem den kleinsten. Standard 6 = lebendiger Look von v0.1; physikalisch sauberer ist etwa 0,5.",
      "Gives vortices back the energy the coarse grid smears away, mostly the smallest. Default 6 = lively v0.1 look; physically cleaner is about 0.5."
    ) + fx("F = ε·Δx·(N × ζp̂),  N = ∇|ζ| / |∇|ζ||"),
    f2
  ).range("drag", t("Reibung", "Drag"), 0, 2, 5e-3, t("Bremst den ganzen Wind gleichmäßig ab.", "Slows the whole wind field uniformly.") + fx("u ← u / (1 + r·Δt)"), f3);
}
function abschnittStuerme(p, k) {
  const { pct, f2, fx } = k;
  return p.section(t("Stürme", "Storms"), void 0, true).toggle(
    "storms",
    t("Vorlagen-Stürme", "Preset storms"),
    t(
      "Setzt die bekannten Stürme der Vorlage (z. B. Großer Roter Fleck) beim Start als Wirbel ein.",
      "Seeds the preset’s known storms (e.g. the Great Red Spot) as vortices at start."
    ) + fx(t("v(d) = 2,33 · x·e<sup>−x²</sup>,  x = d / r", "v(d) = 2.33 · x·e<sup>−x²</sup>,  x = d / r"))
  ).toggle(
    "remember",
    t("Zustand merken", "Remember state"),
    t(
      "Modul. Speichert den fertig eingeschwungenen Planeten in diesem Browser. Beim nächsten Laden mit denselben Einstellungen ist er sofort da, ohne Einschwingen. Nur der letzte Zustand wird behalten; je nach Farbauflösung braucht er 10 bis 200 MB Speicher im Browser.",
      "Module. Saves the fully spun-up planet in app browser. Next time with the same settings it appears instantly, without spin-up. Only the latest state is kept; depending on colour resolution it needs 10 to 200 MB of browser storage."
    )
  ).toggle(
    "focusStorm",
    t("Start mit Hauptsturm im Blick", "Start with main storm in view"),
    t(
      "Dreht den Planeten nach dem Laden so, dass der größte Sturm der Vorlage (bei Jupiter der Große Rote Fleck) am Anfang der Tagseite vor der Kamera steht.",
      "After loading, turns the planet so the preset’s largest storm (Jupiter: the Great Red Spot) sits at the start of the day side in front of the camera."
    )
  ).range(
    "stormSize",
    t("Sturm-Größe", "Storm size"),
    0.2,
    5,
    0.05,
    t(
      "Radius aller Stürme als Faktor, unabhängig vom Drehtempo. Groß und langsam ist so möglich: große Sturm-Größe, kleines Drehtempo.",
      "Radius of all storms as a factor, independent of spin speed. Big and slow is possible: large storm size, low spin speed."
    ) + fx("r′ = r · Faktor"),
    (v) => `${v.toFixed(2)}×`
  ).range("stormStrength", t("Sturm-Drehtempo", "Storm spin speed"), 0, 10, 0.05, t("Wie schnell sich die Stürme drehen, relativ zur Jet-Stärke. Die Größe stellst du getrennt unter „Sturm-Größe“ ein.", "How fast storms spin, relative to jet strength. Size is set separately under “Storm size”."), f2).range(
    "stormHold",
    t("Stürme festhalten", "Hold storms"),
    0,
    1,
    0.01,
    t(
      "Treibt die Vorlagen-Stürme dauerhaft an. 0 = reine Physik (sie dürfen treiben, verschmelzen, vergehen), 1 = wie ein Beobachtungsdatum festgehalten.",
      "Keeps driving the preset storms. 0 = pure physics (they may drift, merge, fade), 1 = enforced like observation data."
    ) + fx(t("u += (v<sub>Sturm</sub> − u) · 2·w·Maske·Δt", "u += (v<sub>storm</sub> − u) · 2·w·mask·Δt")),
    pct
  ).range(
    "stormSpawn",
    t("Neue Stürme", "New storms"),
    0,
    5,
    0.01,
    t(
      "Wie oft Konvektion einen neuen Wirbel anstößt (pro Sekunde Simulationszeit). Der Drehsinn folgt der Scherung an der Stelle, denn nur ein mitdrehender Wirbel überlebt sie. In antizyklonalen Zonen entstehen so weiße Ovale, in zyklonalen Gürteln dunkle Barken.",
      "How often convection kicks off a new vortex (per second of simulated time). Its spin follows the local shear, because only a co-rotating vortex survives it. Anticyclonic zones grow white ovals, cyclonic belts dark barges."
    ) + fx(t("Drehsinn = sign(ζ<sub>Hintergrund</sub>),  ζ ≈ −∂U/∂φ", "spin = sign(ζ<sub>background</sub>),  ζ ≈ −∂U/∂φ")),
    f2
  ).range(
    "kickLife",
    t("Anstoß-Dauer", "Kick duration"),
    0.5,
    120,
    0.5,
    t(
      "Wie lange ein neuer Sturm angetrieben wird, bevor er frei ist. Kurz = kurzes Aufflackern. Lang = er wächst zu einem großen Wirbel heran und lebt dann von der Physik: er treibt mit dem Jet, verschmilzt oder zerfällt.",
      "How long a new storm is driven before it is free. Short = a brief flicker. Long = it grows into a big vortex and then lives on physics: drifts with the jet, merges or decays."
    ) + fx(t("w(t) = sin(π · t / Dauer)", "w(t) = sin(π · t / duration)")),
    (v) => `${v.toFixed(1)} s`
  ).range("stormTint", t("Sturm-Farbe", "Storm colour"), 0, 10, 0.05, t("Wie stark ein angetriebener Sturm seine Farbe in die Wolken gibt.", "How strongly a driven storm tints the clouds."), f2);
}
function abschnittWolkenfarbe(p, k) {
  const { app, f2, f3, fx } = k;
  return p.section(t("Wolkenfarbe", "Cloud colour"), t("Darstellung Flüssigkeit und Partikel. Die Farbe folgt dem Wind und kehrt langsam zur Bandfarbe zurück:", "Looks liquid and particles. Colour follows the wind and slowly returns to the band colour:"), true).custom(app.formulaNote(t("c(p) ← mix(c(p − u·Δt), c<sub>Band</sub>(φ + Mäander), 1 − e<sup>−k·Δt</sup>)", "c(p) ← mix(c(p − u·Δt), c<sub>band</sub>(φ + meander), 1 − e<sup>−k·Δt</sup>)"))).range(
    "bandRelax",
    t("Band-Rückstellung", "Band restoring"),
    0,
    2,
    5e-3,
    t(
      "k: wie schnell die Farbe zum Band ihrer Breite zurückkehrt. 0 = alles vermischt sich zu Brei, hoch = starre Streifen. Zeitkonstante 1/k: bei 0,06 etwa 17 s, so lange dauert es auch, bis eine Änderung eingeschwungen ist.",
      "k: how fast colour returns to its latitude’s band. 0 = everything mixes into mush, high = rigid stripes. Time constant 1/k: about 17 s at 0.06, which is also how long a change takes to settle."
    ),
    f3
  ).range(
    "fineStripes",
    t("Feinstreifen", "Fine stripes"),
    0,
    5,
    0.05,
    t(
      "Feine Farbstreifen innerhalb der Bänder. Erst sie machen sichtbar, wie die Strömung Farbe zu Filamenten zieht.",
      "Fine colour stripes inside the bands. They make it visible how the flow pulls colour into filaments."
    ),
    f2
  ).range("bandWobble", t("Band-Mäander", "Band meander"), 0, 6, 0.05, t("Verbiegt die Bandgrenzen mit Rauschen.", "Bends band edges with noise.") + fx(t("φ′ = φ + Rauschen(4p) · m · 0,04", "φ′ = φ + noise(4p) · m · 0.04")), f2).range("contrast", t("Band-Kontrast", "Band contrast"), 0, 4, 0.05, t("Farbunterschied zwischen hellen Zonen und dunklen Gürteln.", "Colour difference between bright zones and dark belts.") + fx(t("c = c̄ + (c − c̄) · Kontrast", "c = c̄ + (c − c̄) · contrast")), f2).range("convection", t("Konvektion", "Convection"), 0, 10, 0.05, t("Helle Wolkentürme, die aus der Tiefe aufsteigen (Ammoniak-Eis).", "Bright cloud towers rising from below (ammonia ice)."), f2);
}
function abschnittCurl(p, k) {
  const { app, f2, f3, fx } = k;
  return p.section(t("Curl noise", "Curl noise"), t("Rechenmodell Curl-Noise: Wind = Jets + Curl-Noise + Wirbel.", "Maths model curl noise: wind = jets + curl noise + vortices."), true).custom(app.formulaNote(t("v = ê<sub>Ost</sub>·U(φ) + p × ∇ψ + Σ Wirbel,   ψ = Σ<sub>k</sub> ½<sup>k</sup> · Rauschen(2<sup>k</sup> f · p, t)", "v = ê<sub>E</sub>·U(φ) + p × ∇ψ + Σ vortices,   ψ = Σ<sub>k</sub> ½<sup>k</sup> · noise(2<sup>k</sup> f · p, t)"))).range("curlStrength", t("Stärke", "Strength"), 0, 10, 0.01, t("Wie stark das Rauschfeld gegenüber den Jets ist.", "Strength of the noise field relative to the jets."), f2).range("curlFreq", t("Frequenz", "Frequency"), 0.2, 32, 0.1, t("Grundfrequenz f des Rauschens: hoch = viele kleine Wirbel.", "Base frequency f of the noise: high = many small swirls."), (v) => v.toFixed(1)).range("curlSpeed", t("Veränderung", "Evolution"), 0, 0.5, 5e-3, t("Wie schnell sich das Rauschfeld mit der Zeit umbaut.", "How fast the noise field changes over time."), f3).range("curlOctaves", t("Oktaven", "Octaves"), 1, 6, 1, t("Anzahl überlagerter Rausch-Ebenen k. Mehr = feinere Details.", "Number of stacked noise layers k. More = finer detail.")).range(
    "vortexCount",
    t("Wirbel", "Vortices"),
    0,
    256,
    1,
    t(
      "Eingestreute Wirbel (Gaseous Giganticus). Nur wo die Jets schwach sind, und nur mit dem Drehsinn der lokalen Scherung, sonst würden sie zerrissen.",
      "Seeded vortices (Gaseous Giganticus). Only where jets are weak, and only with the spin of the local shear, otherwise they would be torn apart."
    ) + fx(t("ω(d) = ω₀·sin(π·d/r),  Drehsinn = sign(−∂U/∂φ)", "ω(d) = ω₀·sin(π·d/r),  spin = sign(−∂U/∂φ)"))
  ).range("vortexStrength", t("Wirbel-Stärke", "Vortex strength"), 0, 10, 0.05, t("Drehgeschwindigkeit ω₀ der eingestreuten Wirbel relativ zur Jet-Stärke.", "Spin ω₀ of the seeded vortices relative to jet strength."), f2);
}
function abschnittPartikel(p, k) {
  const { app, pct, f3, fx } = k;
  return p.section(t("Partikel", "Particles"), t("Darstellung Partikel. Jeder Partikel bewegt sich mit dem Wind und mischt seine Farbe in die Textur:", "Particle looks. Each particle moves with the wind and blends its colour into the texture:"), true).custom(app.formulaNote(t("p ← normalize(p + v(p + v·Δt/2)·Δt),   c<sub>Texel</sub> ← mix(c<sub>Texel</sub>, c<sub>Partikel</sub>, α·sin(π·Alter/Lebensdauer))", "p ← normalize(p + v(p + v·Δt/2)·Δt),   c<sub>texel</sub> ← mix(c<sub>texel</sub>, c<sub>particle</sub>, α·sin(π·age/lifetime))"))).range(
    "lifetime",
    t("Lebensdauer", "Lifetime"),
    0.5,
    60,
    0.5,
    t(
      "Sekunden bis zur Neugeburt. Lang = lange Schlieren. Bei 60 leben Partikel ewig (Gaseous Giganticus).",
      "Seconds until rebirth. Long = long streaks. At 60 particles live forever (Gaseous Giganticus)."
    ),
    (v) => v >= 60 ? t("ewig", "forever") : `${v.toFixed(1)} s`
  ).range("opacity", t("Deckkraft", "Opacity"), 0.01, 1, 0.01, t("α: wie stark ein Partikel seine Farbe in die Textur schreibt.", "α: how strongly a particle writes its colour into the texture."), pct).range("blur", t("Weichzeichnen", "Blur"), 0, 1, 0.01, t("Verwischt die Textur jedes Bild ein wenig, damit aus Punkten Wolken werden.", "Blurs the texture slightly every frame so points become clouds.") + fx(t("c ← mix(c, Mittel der 4 Nachbarn, b)", "c ← mix(c, mean of 4 neighbours, b)")), pct).range(
    "fade",
    t("Verblassen", "Fade"),
    0,
    1,
    5e-3,
    t(
      "Nur Darstellung „Partikel rein“: wie schnell die Textur zu einer einzigen Mittelfarbe verblasst (jasper-r). Die Bänder entstehen dann allein aus den Partikeln.",
      "“Pure particles” look only: how fast the texture fades to one mean colour (jasper-r). Bands then come from the particles alone."
    ) + fx(t("c ← mix(c, c<sub>Mittel</sub>, 1 − e<sup>−k·Δt</sup>)", "c ← mix(c, c<sub>mean</sub>, 1 − e<sup>−k·Δt</sup>)")),
    f3
  ).range(
    "viewFocus",
    t("Sichtfeld-Anteil", "View focus"),
    0,
    0.95,
    0.05,
    t(
      "Anteil der Partikel, die auf der sichtbaren Seite geboren werden. Bei 0,8 landen 80 % der Rechenarbeit dort, wo du hinschaust: schärfer beim Heranzoomen, gleiche Kosten. Die Rückseite verblasst dann langsamer als sie bemalt wird; zu hoch gewählt wirkt sie beim Drehen blasser.",
      "Share of particles born on the visible side. At 0.8, 80 % of the work lands where you look: sharper when zooming in, same cost. The far side then gets painted less; set too high it looks paler when it turns into view."
    ),
    pct
  );
}
function abschnittRelief(p, k) {
  const { f2, fx } = k;
  return p.section("Relief", t("Relief und die Relief-Module. Alle Module sind einzeln schaltbar, aus = wie v0.4.", "Relief and the relief modules. Each module is a switch; off = as v0.4."), true).range(
    "relief",
    "Relief",
    0,
    5,
    0.01,
    t(
      "Neigt die Flächennormale nach der Helligkeit: helle Wolken wirken höher und werfen weiche Schatten. Das ist eine Beleuchtungs-Täuschung, keine echte Höhe (keine Parallaxe, keine Silhouette).",
      "Tilts the surface normal by brightness: bright clouds look higher and cast soft shading. This is a lighting trick, not real height (no parallax, no silhouette)."
    ) + fx(t("n′ = normalize(n − ∇Helligkeit · Relief · 3)", "n′ = normalize(n − ∇brightness · relief · 3)")),
    f2
  ).toggle(
    "reliefMulti",
    t("Mehrstufiges Relief", "Multi-scale relief"),
    t(
      "Modul, aus = wie bisher. Nimmt die Höhe aus der Helligkeit in drei Größen: große Wirbel und Bänder bekommen viel Tiefe, feine Krümel und Partikel wenig. Die Stärke insgesamt bleibt der Regler „Relief“.",
      "Module, off = as before. Takes height from brightness at three sizes: big vortices and bands get a lot of depth, fine crumbs and particles little. Overall strength stays the “Relief” control."
    ) + fx("∇h = f·∇L(e₀) + g·½(∇L̄(4e₀) + ∇L̄(16e₀))")
  ).range("reliefCoarse", t("Grobe Stufen", "Coarse levels"), 0, 5, 0.05, t("Tiefe der großen Strukturen (Wirbel, Bänder).", "Depth of large structures (vortices, bands)."), f2).range("reliefFine", t("Feine Stufe", "Fine level"), 0, 1, 0.01, t("Anteil der feinsten Stufe. 1 = so stark wie das bisherige Relief, 0 = keine Krümel.", "Share of the finest level. 1 = as strong as the old relief, 0 = no crumbs."), f2).range("reliefSize", t("Größe der groben Stufen", "Coarse level size"), 0.25, 4, 0.05, t("Wie groß die groben Stufen greifen.", "How wide the coarse levels reach."), f2).toggle(
    "reliefAdapt",
    t("An Pixelgröße anpassen", "Adapt to pixel size"),
    t("Die feinste Stufe ist nie kleiner als ein Bildschirmpixel. Nimmt das Krabbeln und Flimmern aus der Ferne.", "The finest level is never smaller than a screen pixel. Removes crawling and flicker from afar.")
  ).toggle(
    "depthOn",
    t("Tiefe aus der Physik", "Depth from physics"),
    t(
      "Modul, zusätzlich zum Relief. Hochdruck-Wirbel wie der Große Rote Fleck wölben sich, Tiefdruck-Wirbel sind Senken (Juno: der Fleck ist ein flacher Pfannkuchen, 300–500 km tief). Die Partikel gehen nicht ein, darum kein Krabbeln.",
      "Module, on top of the relief. High-pressure vortices like the Great Red Spot bulge, low-pressure ones are dips (Juno: the spot is a flat pancake, 300–500 km deep). Particles do not enter, so no crawling."
    ) + fx("h = p  oder  h = −ζ / f,  f ∝ sin φ")
  ).select(
    "depthSource",
    t("Quelle der Tiefe", "Depth source"),
    [["pressure", t("Druck (nur Stable Fluids, sonst Wirbelstärke)", "Pressure (Stable Fluids only, else vorticity)")], ["vorticity", t("Wirbelstärke aus dem Wind (beide Modelle)", "Vorticity from the wind (both models)")]],
    t("Druck gibt es nur im Rechenmodell Stable Fluids. Bei Curl-Noise wird automatisch die Wirbelstärke genommen, die aus dem Wind beider Modelle berechnet wird.", "Pressure exists only in the Stable Fluids model. With curl noise the vorticity is used automatically; it is computed from the wind of both models.")
  ).range("depthStrength", t("Tiefe", "Depth"), 0, 10, 0.05, t("Wie stark die Wirbel sich wölben oder einsinken.", "How strongly vortices bulge or sink."), f2).toggle(
    "pomOn",
    t("Parallaxe mit Eigenschatten", "Parallax with self-shadow"),
    t(
      "Modul, zusätzlich. Verfolgt den Sichtstrahl in die Höhenkarte (Helligkeit plus Tiefe aus der Physik, falls an): hohe Stellen verdecken tiefe, Wirbelränder werfen Schatten in den Trichter. Kostet mehr Rechenleistung.",
      "Module, on top. Traces the view ray into the height map (brightness plus depth from physics, if on): high parts hide low ones, vortex rims cast shadows into the funnel. Costs more GPU."
    ) + fx("Parallax Occlusion Mapping (Tatarchuk 2006)")
  ).range("pomHeight", t("Parallaxe-Höhe", "Parallax height"), 0, 10, 0.05, t("Wie hoch die Höhenkarte für die Parallaxe ist.", "How tall the height map is for parallax."), f2).range("pomShadow", t("Eigenschatten", "Self-shadow"), 0, 2, 0.05, t("Wie dunkel die Schatten in den Senken werden.", "How dark shadows in the dips get."), f2).toggle(
    "arghOn",
    t("Argh-Volumen (Arghanion)", "Argh volume (Arghanion)"),
    t(
      "Modul. Das Volumen-Verfahren aus Arghanions Blender-Tutorial (eigenes Demo: gasriese-volumen-demo), aber mit dem LIVE simulierten Farbstoff statt eines Fotos: die Farbe verschiebt einen Kugel-Dichtekörper, helle Wolken liegen tiefer, dunkle höher. Echte Silhouette, Schatten zur Sonne, verwirbelt mit der Strömung. Ersetzt die glatte Oberfläche.",
      "Module. The volume method from Arghanion’s Blender tutorial (own demo: gasriese-volumen-demo), but driven by the LIVE simulated dye instead of a photo: colour displaces a spherical density body, bright clouds sit lower, dark ones higher. Real silhouette, shadows toward the sun, swirls with the flow. Replaces the smooth surface."
    ) + fx("q = p ⊙ (1 − f + f·C),  Dichte = σ·[1 − |q| ≥ t],  L = C · f_HG · E · e^(−∫σ ds)")
  ).range("arghMix", t("Argh: Verschiebung f", "Argh: displacement f"), 0, 0.2, 2e-3, t("Mix-Faktor f aus dem Video (0,054). Größer = tiefere Täler und höhere Wolkenberge.", "Mix factor f from the video (0.054). Larger = deeper valleys and taller cloud tops."), (v) => v.toFixed(3)).range("arghDensity", t("Argh: Dichte", "Argh: density"), 5, 200, 1, t("Extinktion je Planetenradius. Klein = weiche, durchscheinende Haut; groß = harte Kante.", "Extinction per planet radius. Small = soft, translucent skin; large = hard edge."), (v) => v.toFixed(0)).range("arghAniso", t("Argh: Anisotropie g", "Argh: anisotropy g"), -0.9, 0.9, 0.01, t("Henyey-Greenstein: > 0 streut nach vorn (Gegenlicht hell), 0 wie im Video.", "Henyey-Greenstein: > 0 scatters forward (bright backlight), 0 as in the video."), f2);
}
function abschnittLicht(p, k) {
  const { f2, fx } = k;
  return p.section(t("Licht und Ansicht", "Light and view"), void 0, true).range(
    "sunAngle",
    t("Sonnenstand", "Sun angle"),
    -180,
    180,
    1,
    t("Richtung der Sonne. 0° = Sonne hinter der Kamera (voller Planet), 90° = Halbphase.", "Sun direction. 0° = sun behind the camera (full disc), 90° = half phase."),
    (v) => `${v}°`
  ).select(
    "twilight",
    t("Dämmerung", "Twilight"),
    [["v04", t("wie v0.4 (Streifen)", "as v0.4 (stripe)")], ["soft", t("weich, nach Atmosphäre", "soft, by atmosphere")], ["off", t("aus", "off")]],
    t(
      "Aufhellung hinter der Tag-Nacht-Grenze. v0.4: fester Buckel, sieht wie eine Kraterlinie aus. Weich: fällt nur ab, ohne Stufe, so stark wie die Atmosphäre. Aus: nur Sonnenlicht.",
      "Brightening past the day–night line. v0.4: fixed bump that looks like a crater line. Soft: only falls off, no step, as strong as the atmosphere. Off: sunlight only."
    )
  ).select(
    "rimGlow",
    t("Randschimmer", "Rim glow"),
    [["v04", t("wie v0.4", "as v0.4")], ["soft", t("weich", "soft")], ["off", t("aus", "off")]],
    t("Atmosphären-Schimmer am Planetenrand auf der Sonnenseite.", "Atmosphere glow at the planet edge on the sun side.")
  ).range(
    "limb",
    t("Randverdunkelung", "Limb darkening"),
    0.8,
    2,
    0.01,
    t("Minnaert-Exponent k. 1 = matte Kugel; höher = dunkler Rand wie bei echten Gasplaneten.", "Minnaert exponent k. 1 = matte sphere; higher = darker limb, as on real gas giants.") + fx("I = (n·l)<sup>k</sup> · (n·v)<sup>k−1</sup>"),
    f2
  ).range("atmosphere", t("Dunstsaum", "Haze rim"), 0, 6, 0.05, t("Helligkeit des Atmosphärensaums am Planetenrand.", "Brightness of the atmospheric rim at the planet’s edge.") + fx(t("Saum = e<sup>−h/0,025</sup>", "rim = e<sup>−h/0.025</sup>")), f2).range("exposure", t("Belichtung", "Exposure"), 0.1, 5, 0.05, t("Gesamthelligkeit vor der ACES-Tonwertkurve.", "Overall brightness before the ACES tone curve."), f2).range(
    "nebula",
    t("Milchstraße", "Milky Way"),
    0,
    3,
    0.01,
    t(
      "Derselbe Himmel wie beim Gesteinsplaneten: helles Band mit Kern, Staubbahnen, rote Gaswolken. Steht fest, nur der Planet dreht sich.",
      "The same sky as on the rocky planet: bright band with a core, dust lanes, red gas clouds. It stays fixed, only the planet turns."
    ),
    f2
  ).range("stars", t("Sterne", "Stars"), 0, 3, 0.01, t("Helligkeit der Sterne; im Milchstraßenband stehen mehr.", "Brightness of the stars; more of them sit in the Milky Way band."), f2).toggle(
    "map",
    t("Kartenansicht", "Map view"),
    t("Zeigt die ganze Kugel als flache Weltkarte (Längen- und Breitengrade).", "Shows the whole sphere as a flat map (longitude/latitude).")
  ).select(
    "view",
    t("Feld anzeigen", "Show field"),
    [["0", t("Wolken", "Clouds")], ["1", t("Wind (Richtung)", "Wind (direction)")], ["2", t("Wirbelstärke", "Vorticity")], ["3", t("Druck", "Pressure")]],
    t(
      "Debug-Ansichten. Wind: Rot = Ost, Grün = Nord. Wirbelstärke: Rot = gegen den Uhrzeigersinn, Blau = im Uhrzeigersinn. Druck nur bei Stable Fluids.",
      "Debug views. Wind: red = east, green = north. Vorticity: red = counter-clockwise, blue = clockwise. Pressure only with Stable Fluids."
    )
  );
}
const VOLLBILD_VS = (
  /* wgsl */
  `
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}
`
);
const KUBIK = (
  /* wgsl */
  `
fn keys(x0: f32) -> f32 {
  let a = -0.5; let x = abs(x0);
  if (x <= 1.0) { return (a + 2.0) * x * x * x - (a + 3.0) * x * x + 1.0; }
  if (x < 2.0) { return a * x * x * x - 5.0 * a * x * x + 8.0 * a * x - 4.0 * a; }
  return 0.0;
}
fn kubisch(t: texture_2d<f32>, uv: vec2f) -> vec3f {
  let n = vec2i(textureDimensions(t));
  let s = uv * vec2f(n) - 0.5; let i = vec2i(floor(s)); let f = s - floor(s);
  var summe = vec3f(0.0);
  for (var y = -1; y <= 2; y++) {
    let wy = keys(f32(y) - f.y);
    for (var x = -1; x <= 2; x++) { summe += textureLoad(t, clamp(i + vec2i(x, y), vec2i(0), n - 1), 0).rgb * (keys(f32(x) - f.x) * wy); }
  }
  return max(summe, vec3f(0.0));
}
`
);
const LANCZOS2 = (
  /* wgsl */
  `
fn lanczos2(x0: f32) -> f32 {
  let x = abs(x0);
  if (x < 1e-5) { return 1.0; }
  if (x >= 2.0) { return 0.0; }
  let p = 3.14159265359 * x;
  return (sin(p) / p) * (sin(p * 0.5) / (p * 0.5));
}
`
);
const STUFEN_KOPF = (
  /* wgsl */
  `
struct K { g: vec4f, p: vec4f };   // g: Quelle Breite/Höhe, Ziel Breite/Höhe · p: x Schärfe bzw. innerer Radius, y Übergang, z Radius
@group(0) @binding(0) var<uniform> K0: K;${VOLLBILD_VS}`
);
const T = "@group(0) @binding(2) var quelle: texture_2d<f32>;\n";
const S = "@group(0) @binding(1) var glatt: sampler;\n";
const A = "@group(0) @binding(3) var hilfe: texture_2d<f32>;\n";
const LADEN = (
  /* wgsl */
  `
fn lade(p: vec2i) -> vec3f { return textureLoad(quelle, clamp(p, vec2i(0), vec2i(textureDimensions(quelle)) - 1), 0).rgb; }
`
);
const LINEAR = S + T + /* wgsl */
`
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f { return vec4f(textureSampleLevel(quelle, glatt, pos.xy / K0.g.zw, 0.0).rgb, 1.0); }
`;
const KUBISCH = T + KUBIK + /* wgsl */
`
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f { return vec4f(kubisch(quelle, pos.xy / K0.g.zw), 1.0); }
`;
const LANCZOS = T + LADEN + LANCZOS2 + /* wgsl */
`
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let s = pos.xy / K0.g.zw * K0.g.xy - 0.5;
  let i = vec2i(floor(s)); let f = s - floor(s);
  var summe = vec3f(0.0); var gew = 0.0;
  for (var y = -1; y <= 2; y++) { for (var x = -1; x <= 2; x++) {
    let g = lanczos2(f32(x) - f.x) * lanczos2(f32(y) - f.y);
    summe += lade(i + vec2i(x, y)) * g; gew += g;
  } }
  return vec4f(max(summe / gew, vec3f(0.0)), 1.0);
}
`;
const KANTE = T + LADEN + LANCZOS2 + /* wgsl */
`
fn luma(c: vec3f) -> f32 { return c.r + 2.0 * c.g + c.b; }
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let s = pos.xy / K0.g.zw * K0.g.xy - 0.5;
  let i = vec2i(floor(s)); let f = s - floor(s);
  var c: array<vec3f, 16>; var l: array<f32, 16>;
  for (var y = 0; y < 4; y++) { for (var x = 0; x < 4; x++) {
    if ((x == 0 || x == 3) && (y == 0 || y == 3)) { continue; }
    let k = y * 4 + x; c[k] = lade(i + vec2i(x - 1, y - 1)); l[k] = luma(c[k]);
  } }
  var jxx = 0.0; var jyy = 0.0; var jxy = 0.0;
  var lo = vec3f(1e4); var hi = vec3f(-1e4);
  for (var y = 1; y <= 2; y++) { for (var x = 1; x <= 2; x++) {
    let k = y * 4 + x;
    let g = vec2f(l[k + 1] - l[k - 1], l[k + 4] - l[k - 4]);
    let b = select(1.0 - f.x, f.x, x == 2) * select(1.0 - f.y, f.y, y == 2);
    jxx += b * g.x * g.x; jyy += b * g.y * g.y; jxy += b * g.x * g.y;
    lo = min(lo, c[k]); hi = max(hi, c[k]);
  } }
  let spur = jxx + jyy;
  var staerke = 0.0; var dir = vec2f(1.0, 0.0);
  if (spur > 1e-6) {
    let anteil = clamp(sqrt((jxx - jyy) * (jxx - jyy) + 4.0 * jxy * jxy) / spur, 0.0, 1.0);   // (λ1−λ2)/(λ1+λ2)
    staerke = anteil * anteil;
    let th = 0.5 * atan2(2.0 * jxy, jxx - jyy);        // Hauptrichtung = Gradient (quer zur Kante)
    dir = vec2f(cos(th), sin(th));
  }
  let streck = 1.0 / max(abs(dir.x), abs(dir.y));
  let quer = mix(1.0, streck, staerke);
  let laengs = mix(1.0, 0.5, staerke);
  var summe = vec3f(0.0); var gew = 0.0;
  for (var y = 0; y < 4; y++) { for (var x = 0; x < 4; x++) {
    if ((x == 0 || x == 3) && (y == 0 || y == 3)) { continue; }
    let o = vec2f(f32(x - 1), f32(y - 1)) - f;
    let r = length(vec2f(dot(o, dir) * quer, dot(o, vec2f(-dir.y, dir.x)) * laengs));
    let g = lanczos2(r);
    summe += c[y * 4 + x] * g; gew += g;
  } }
  return vec4f(clamp(summe / gew, lo, hi), 1.0);
}
`;
const SCHARF = T + LADEN + /* wgsl */
`
fn lin(p: vec2i) -> vec3f { return pow(max(lade(p), vec3f(0.0)), vec3f(2.2)); }
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let p = vec2i(pos.xy);
  let a = lin(p + vec2i(0, -1)); let b = lin(p + vec2i(-1, 0)); let c = lin(p); let d = lin(p + vec2i(1, 0)); let e = lin(p + vec2i(0, 1));
  let mn = min(c.g, min(min(a.g, b.g), min(d.g, e.g)));
  let mx = max(c.g, max(max(a.g, b.g), max(d.g, e.g)));
  let basis = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-5), 0.0, 1.0));
  let w = basis * (-1.0 / mix(8.0, 5.0, K0.p.x));
  let o = (c + w * (a + b + d + e)) / (1.0 + 4.0 * w);
  return vec4f(pow(clamp(o, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2)), 1.0);
}
`;
const DITHER = T + LADEN + /* wgsl */
`
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let n = fract(52.9829189 * fract(dot(pos.xy, vec2f(0.06711056, 0.00583715))));
  return vec4f(lade(vec2i(pos.xy)) + (n - 0.5) / 255.0, 1.0);
}
`;
const FXAA = S + T + /* wgsl */
`
fn hol(uv: vec2f) -> vec3f { return textureSampleLevel(quelle, glatt, uv, 0.0).rgb; }
fn hell(c: vec3f) -> f32 { return sqrt(max(dot(c, vec3f(0.299, 0.587, 0.114)), 0.0)); }
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let px = 1.0 / K0.g.xy; let uv = pos.xy * px;
  let farbe = hol(uv); let m = hell(farbe);
  let u = hell(hol(uv + vec2f(0.0, px.y))); let d = hell(hol(uv - vec2f(0.0, px.y)));
  let l = hell(hol(uv - vec2f(px.x, 0.0))); let r = hell(hol(uv + vec2f(px.x, 0.0)));
  let tief = min(m, min(min(u, d), min(l, r))); let hoch = max(m, max(max(u, d), max(l, r)));
  let spanne = hoch - tief;
  if (spanne < max(0.0312, hoch * 0.125)) { return vec4f(farbe, 1.0); }
  let dl = hell(hol(uv - px)); let ur = hell(hol(uv + px));
  let ul = hell(hol(uv + vec2f(-px.x, px.y))); let dr = hell(hol(uv + vec2f(px.x, -px.y)));
  let waagr = abs(ul - 2.0 * l + dl) + 2.0 * abs(u - 2.0 * m + d) + abs(ur - 2.0 * r + dr);
  let senkr = abs(ur - 2.0 * u + ul) + 2.0 * abs(r - 2.0 * m + l) + abs(dr - 2.0 * d + dl);
  let quer = waagr >= senkr;                                   // waagrechte Kante
  let n1 = select(l, d, quer); let n2 = select(r, u, quer);
  let erste = abs(n1 - m) >= abs(n2 - m);
  let grenze = 0.25 * max(abs(n1 - m), abs(n2 - m));
  var schritt = select(px.x, px.y, quer); if (erste) { schritt = -schritt; }
  let mittel = 0.5 * (select(n2, n1, erste) + m);
  var start = uv; if (quer) { start.y += 0.5 * schritt; } else { start.x += 0.5 * schritt; }
  let lauf = select(vec2f(0.0, px.y), vec2f(px.x, 0.0), quer);
  var weite = array<f32, 12>(1.0, 1.0, 1.0, 1.0, 1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0);
  var a = start - lauf; var b = start + lauf;
  var ea = hell(hol(a)) - mittel; var eb = hell(hol(b)) - mittel;
  var fa = abs(ea) >= grenze; var fb = abs(eb) >= grenze;
  if (!fa) { a -= lauf; }
  if (!fb) { b += lauf; }
  for (var k = 2; k < 12; k++) {
    if (fa && fb) { break; }
    if (!fa) { ea = hell(hol(a)) - mittel; fa = abs(ea) >= grenze; }
    if (!fb) { eb = hell(hol(b)) - mittel; fb = abs(eb) >= grenze; }
    if (!fa) { a -= lauf * weite[k]; }
    if (!fb) { b += lauf * weite[k]; }
  }
  let da = select(uv.y - a.y, uv.x - a.x, quer); let db = select(b.y - uv.y, b.x - uv.x, quer);
  let nahA = da < db;
  var versatz = 0.5 - min(da, db) / max(da + db, 1e-6);
  if ((select(eb, ea, nahA) < 0.0) == (m < mittel)) { versatz = 0.0; }   // Ende passt nicht zur Mitte
  let schnitt = (2.0 * (u + d + l + r) + (dl + ul) + (dr + ur)) / 12.0;
  let s1 = clamp(abs(schnitt - m) / spanne, 0.0, 1.0);
  let s2 = (-2.0 * s1 + 3.0) * s1 * s1;
  versatz = max(versatz, s2 * s2 * 0.75);
  var ziel = uv; if (quer) { ziel.y += versatz * schritt; } else { ziel.x += versatz * schritt; }
  return vec4f(hol(ziel), 1.0);
}
`;
const M_KANTEN = T + LADEN + /* wgsl */
`
fn L(p: vec2i) -> f32 { return dot(lade(p), vec3f(0.2126, 0.7152, 0.0722)); }
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let p = vec2i(pos.xy); let c = L(p);
  let links = L(p - vec2i(1, 0)); let oben = L(p - vec2i(0, 1));
  let cl = abs(c - links); let ct = abs(c - oben);
  if (cl < 0.1 && ct < 0.1) { return vec4f(0.0); }
  let cr = abs(c - L(p + vec2i(1, 0))); let cb = abs(c - L(p + vec2i(0, 1)));
  // eine Kante zählt nur, wenn kein Nachbar-Kontrast mehr als doppelt so stark ist
  let maxL = max(max(ct, cr), max(cb, max(cl, abs(links - L(p - vec2i(2, 0))))));
  let maxO = max(max(cl, cr), max(cb, max(ct, abs(oben - L(p - vec2i(0, 2))))));
  return vec4f(select(0.0, 1.0, cl >= 0.1 && 2.0 * cl >= maxL), select(0.0, 1.0, ct >= 0.1 && 2.0 * ct >= maxO), 0.0, 1.0);
}
`;
const M_GEWICHTE = T + /* wgsl */
`
fn KA(p: vec2i) -> vec2f { let d = vec2i(textureDimensions(quelle)); if (any(p < vec2i(0)) || any(p >= d)) { return vec2f(0.0); } return textureLoad(quelle, p, 0).rg; }
// Silhouette von (0, hl) über (len/2, 0) nach (len, hr); Rückgabe: Fläche im Pixel [x, x+1] auf der eigenen (+) und der Gegenseite (−)
fn flaeche(x: f32, len: f32, hl: f32, hr: f32) -> vec2f {
  let mitte = 0.5 * len; var f = vec2f(0.0);
  for (var k = 0; k < 2; k++) {
    let a = max(x, select(0.0, mitte, k == 1)); let b = min(x + 1.0, select(mitte, len, k == 1));
    if (b <= a) { continue; }
    let h = select(hl, hr, k == 1);
    let ya = h * abs(1.0 - 2.0 * a / len); let yb = h * abs(1.0 - 2.0 * b / len);
    let v = 0.5 * (ya + yb) * (b - a);
    f += vec2f(max(v, 0.0), max(-v, 0.0));
  }
  return f;
}
// Trennlinie zwischen Pixel p und seinem Nachbarn p − quer; längs der Linie suchen, Querkanten an beiden Enden bestimmen
fn linie(p: vec2i, laengs: vec2i, quer: vec2i, kanal: i32) -> vec2f {
  var a = 0; var b = 0;
  loop { if (a >= 16 || KA(p - laengs * (a + 1))[kanal] < 0.5) { break; } a++; }
  loop { if (b >= 16 || KA(p + laengs * (b + 1))[kanal] < 0.5) { break; } b++; }
  let andere = 1 - kanal;
  let pl = p - laengs * a; let pr = p + laengs * (b + 1);
  // Querkante in der eigenen Zeile: Silhouette läuft ins eigene Pixel (+½), in der Gegenzeile: hinaus (−½), beide oder keine: 0
  let hl = 0.5 * (step(0.5, KA(pl)[andere]) - step(0.5, KA(pl - quer)[andere]));
  let hr = 0.5 * (step(0.5, KA(pr)[andere]) - step(0.5, KA(pr - quer)[andere]));
  if (hl == 0.0 && hr == 0.0) { return vec2f(0.0); }
  return flaeche(f32(a), f32(a + b + 1), hl, hr);
}
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let p = vec2i(pos.xy); let e = KA(p);
  var o = vec4f(0.0);
  if (e.g > 0.5) { let f = linie(p, vec2i(1, 0), vec2i(0, 1), 1); o.r = f.x; o.g = f.y; }
  if (e.r > 0.5) { let f = linie(p, vec2i(0, 1), vec2i(1, 0), 0); o.b = f.x; o.a = f.y; }
  return o;
}
`;
const M_MISCHEN = T + A + LADEN + /* wgsl */
`
fn G(p: vec2i) -> vec4f { let d = vec2i(textureDimensions(hilfe)); if (any(p >= d)) { return vec4f(0.0); } return textureLoad(hilfe, p, 0); }
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let p = vec2i(pos.xy); let w = G(p);
  let oben = w.r; let unten = G(p + vec2i(0, 1)).g; let links = w.b; let rechts = G(p + vec2i(1, 0)).a;
  var c = lade(p);
  // nur eine Richtung je Pixel (die mit der größeren Deckung); neu = (1 − a)·alt + a·Gegenüber
  if (oben + unten >= links + rechts) { c = c * (1.0 - min(oben + unten, 1.0)) + lade(p - vec2i(0, 1)) * oben + lade(p + vec2i(0, 1)) * unten; }
  else { c = c * (1.0 - min(links + rechts, 1.0)) + lade(p - vec2i(1, 0)) * links + lade(p + vec2i(1, 0)) * rechts; }
  return vec4f(c, 1.0);
}
`;
const FOVEA = S + T + A + /* wgsl */
`
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / K0.g.zw;
  let r = length(pos.xy - 0.5 * K0.g.zw) / (0.5 * K0.g.w);
  let t = clamp((r - K0.p.x) / max(K0.p.z - K0.p.x, 1e-4), 0.0, 1.0);
  return vec4f(mix(textureSampleLevel(quelle, glatt, uv, 0.0).rgb, textureSampleLevel(hilfe, glatt, uv, 0.0).rgb, t), 1.0);
}
`;
const STUFEN = {
  linear: LINEAR,
  cubic: KUBISCH,
  lanczos: LANCZOS,
  edge: KANTE,
  scharf: SCHARF,
  dither: DITHER,
  fxaa: FXAA,
  mKanten: M_KANTEN,
  mGewichte: M_GEWICHTE,
  mMischen: M_MISCHEN,
  fovea: FOVEA
};
function kanteF16(code) {
  let c = code;
  for (const [alt, neu2] of [
    ["var c: array<vec3f, 16>; var l: array<f32, 16>;", "var c: array<vec3h, 16>; var l: array<f16, 16>;"],
    ["c[k] = lade(i + vec2i(x - 1, y - 1)); l[k] = luma(c[k]);", "c[k] = vec3h(lade(i + vec2i(x - 1, y - 1))); l[k] = c[k].r + 2.0h * c[k].g + c[k].b;"],
    ["let g = vec2f(l[k + 1] - l[k - 1], l[k + 4] - l[k - 4]);", "let g = vec2f(f32(l[k + 1] - l[k - 1]), f32(l[k + 4] - l[k - 4]));"],
    ["lo = min(lo, c[k]); hi = max(hi, c[k]);", "lo = min(lo, vec3f(c[k])); hi = max(hi, vec3f(c[k]));"],
    ["var summe = vec3f(0.0); var gew = 0.0;", "var summe = vec3h(0.0h); var gew = 0.0;"],
    ["summe += c[y * 4 + x] * g; gew += g;", "summe += c[y * 4 + x] * f16(g); gew += g;"],
    ["clamp(summe / gew, lo, hi)", "clamp(vec3f(summe) / gew, lo, hi)"]
  ]) {
    if (!c.includes(alt)) throw new Error("shader-f16: Stelle fehlt: " + alt);
    c = c.replace(alt, neu2);
  }
  return c;
}
class Kette {
  constructor(device) {
    this.device = device;
    this.glatt = device.createSampler({ magFilter: "linear", minFilter: "linear", addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" });
  }
  device;
  tex = /* @__PURE__ */ new Map();
  pipes = /* @__PURE__ */ new Map();
  ubufs = /* @__PURE__ */ new Map();
  glatt;
  /** Zwischentextur unter einem Namen; neu angelegt nur, wenn sich Größe, Format oder Abtastzahl ändern. `neu` meldet das. */
  holen(name, w, h, format = "rgba16float", samples = 1) {
    const key = `${w}x${h} ${format} ${samples}`;
    let e = this.tex.get(name);
    let neu2 = false;
    if (!e || e.key !== key) {
      e?.t.destroy();
      const t2 = this.device.createTexture({
        size: [w, h],
        format,
        sampleCount: samples,
        usage: samples > 1 || format.startsWith("depth") ? GPUTextureUsage.RENDER_ATTACHMENT : GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_SRC | GPUTextureUsage.COPY_DST
      });
      e = { t: t2, v: t2.createView(), key, benutzt: true };
      this.tex.set(name, e);
      neu2 = true;
    }
    e.benutzt = true;
    return { t: e.t, v: e.v, neu: neu2 };
  }
  /** Am Ende jedes Bildes: nicht mehr gebrauchte Zwischentexturen freigeben. */
  aufraeumen() {
    for (const [name, e] of this.tex) {
      if (!e.benutzt) {
        e.t.destroy();
        this.tex.delete(name);
      } else e.benutzt = false;
    }
  }
  zerstoeren() {
    for (const e of this.tex.values()) e.t.destroy();
    for (const b of this.ubufs.values()) b.destroy();
    this.tex.clear();
    this.ubufs.clear();
    this.pipes.clear();
  }
  /** Eine Stufe als Vollbild-Durchgang. */
  stufe(enc, name, quelle, ziel, format, g, p = [0, 0, 0, 0], hilfe) {
    const d = this.device, code = name === "edge16" ? kanteF16(STUFEN.edge) : STUFEN[name];
    const key = `${name} ${format}`;
    let pipe = this.pipes.get(key);
    if (!pipe) {
      const module = d.createShaderModule({ label: `stufe-${name}`, code: (name === "edge16" ? "enable f16;\n" : "") + STUFEN_KOPF + code });
      pipe = d.createRenderPipeline({ layout: "auto", vertex: { module, entryPoint: "vs" }, fragment: { module, entryPoint: "fs", targets: [{ format }] } });
      this.pipes.set(key, pipe);
    }
    const entries = [];
    if (code.includes("K0.")) {
      let u = this.ubufs.get(name);
      if (!u) {
        u = d.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        this.ubufs.set(name, u);
      }
      d.queue.writeBuffer(u, 0, new Float32Array([...g, ...p]));
      entries.push({ binding: 0, resource: { buffer: u } });
    }
    if (code.includes("var glatt")) entries.push({ binding: 1, resource: this.glatt });
    entries.push({ binding: 2, resource: quelle });
    if (hilfe) entries.push({ binding: 3, resource: hilfe });
    const pass = enc.beginRenderPass({ colorAttachments: [{ view: ziel, loadOp: "clear", storeOp: "store", clearValue: [0, 0, 0, 0] }] });
    pass.setPipeline(pipe);
    pass.setBindGroup(0, d.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries }));
    pass.draw(3);
    pass.end();
  }
  /** Für Seiten mit eigenem Zeichenweg (Gesteinsplanet, Sonnensystem): interne Größe und Zielbild liefern; `fertig` führt die Stufen aus. */
  seite(enc, ziel, format, w, h, S2) {
    const mass = S2.fxUp !== "off" ? S2.fxScale : 1;
    const iw = Math.max(16, Math.round(w * mass)), ih = Math.max(16, Math.round(h * mass));
    const o = { up: S2.fxUp, aa: S2.fxAA, scharf: S2.fxSharpOn, staerke: S2.fxSharp, dither: S2.fxDither };
    const innen = Kette.noetig(o, iw, ih, w, h) ? this.holen("seite", iw, ih, format) : null;
    return {
      w: iw,
      h: ih,
      bild: () => innen ? innen.v : ziel(),
      fertig: () => {
        if (innen) this.zeichne(enc(), innen.v, iw, ih, ziel(), format, w, h, o);
        this.aufraeumen();
      }
    };
  }
  /** Braucht die Kette überhaupt einen Durchgang? (Sonst kann direkt ins Ziel gezeichnet werden.) */
  static noetig(o, sw, sh, zw, zh) {
    return o.aa === "fxaa" || o.aa === "mlaa" || o.scharf || o.dither || sw !== zw || sh !== zh;
  }
  /** Quelle (sw × sh) → Ziel (zw × zh): Glätten in Quellauflösung, Hochskalieren, Schärfen und Dithering in Zielauflösung. */
  zeichne(enc, quelle, sw, sh, ziel, zielFormat, zw, zh, o) {
    const schritte = [];
    if (o.aa === "fxaa") schritte.push("fxaa");
    if (o.aa === "mlaa") schritte.push("mlaa");
    if (sw !== zw || sh !== zh) schritte.push(o.up === "edge" && o.f16 && this.device.features.has("shader-f16") ? "edge16" : ["cubic", "lanczos", "edge"].includes(o.up) ? o.up : "linear");
    if (o.scharf) schritte.push("scharf");
    if (o.dither) schritte.push("dither");
    if (!schritte.length) schritte.push("linear");
    let src = quelle, w = sw, h = sh;
    schritte.forEach((s, i) => {
      const letzte = i === schritte.length - 1;
      const gross = s !== "fxaa" && s !== "mlaa";
      const aw = gross ? zw : w, ah = gross ? zh : h;
      const aus = letzte ? { v: ziel } : this.holen(`k${i}-${s}`, aw, ah);
      const fmt = letzte ? zielFormat : "rgba16float";
      if (s === "mlaa") {
        const kanten = this.holen("mlaa-kanten", w, h, "rgba8unorm"), gew = this.holen("mlaa-gewichte", w, h);
        this.stufe(enc, "mKanten", src, kanten.v, "rgba8unorm", [w, h, w, h]);
        this.stufe(enc, "mGewichte", kanten.v, gew.v, "rgba16float", [w, h, w, h]);
        this.stufe(enc, "mMischen", src, aus.v, fmt, [w, h, aw, ah], void 0, gew.v);
      } else this.stufe(enc, s, src, aus.v, fmt, [w, h, aw, ah], [o.staerke, 0, 0, 0]);
      src = aus.v;
      w = aw;
      h = ah;
    });
  }
}
function perspective(fovY, aspect, near, far) {
  const f = 1 / Math.tan(fovY / 2);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = far / (near - far);
  m[11] = -1;
  m[14] = near * far / (near - far);
  return m;
}
function lookAt(eye, target, up) {
  const z = normalize(sub(eye, target));
  const x = normalize(cross(up, z));
  const y = cross(z, x);
  return new Float32Array([
    x[0],
    y[0],
    z[0],
    0,
    x[1],
    y[1],
    z[1],
    0,
    x[2],
    y[2],
    z[2],
    0,
    -dot(x, eye),
    -dot(y, eye),
    -dot(z, eye),
    1
  ]);
}
function multiply(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
  return o;
}
function invert(m) {
  const inv = new Float32Array(16);
  inv[0] = m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] + m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10];
  inv[4] = -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] - m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10];
  inv[8] = m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] + m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9];
  inv[12] = -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] - m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9];
  inv[1] = -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] - m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10];
  inv[5] = m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] + m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10];
  inv[9] = -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] - m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9];
  inv[13] = m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] + m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9];
  inv[2] = m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] + m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6];
  inv[6] = -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] - m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6];
  inv[10] = m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] + m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5];
  inv[14] = -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] - m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5];
  inv[3] = -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] - m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6];
  inv[7] = m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] + m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6];
  inv[11] = -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] - m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5];
  inv[15] = m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] + m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5];
  const det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12];
  for (let i = 0; i < 16; i++) inv[i] /= det;
  return inv;
}
function planetRotation(tilt, spin) {
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const cs = Math.cos(spin), ss = Math.sin(spin);
  const ry = [[cs, 0, ss], [0, 1, 0], [-ss, 0, cs]];
  const rz = [[ct, -st, 0], [st, ct, 0], [0, 0, 1]];
  const out = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) out[r][c] = rz[r][0] * ry[0][c] + rz[r][1] * ry[1][c] + rz[r][2] * ry[2][c];
  return out;
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const normalize = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const takt = (S2) => S2.fxSimRate === "30" ? 2 : S2.fxSimRate === "20" ? 3 : 1;
function jeSchritt(a, wert) {
  const k = a.warm > 0 ? 1 : takt(a.S);
  return k === 1 ? wert : 1 - Math.pow(1 - wert, k);
}
function pflegeFaktor(a) {
  const n = Number(a.S.fxCare);
  return n > 1 ? [n, a.frame % n] : [0, 0];
}
const nummern = /* @__PURE__ */ new WeakMap();
let naechste = 0;
const nummer = (o) => {
  let n = nummern.get(o);
  if (n === void 0) {
    n = ++naechste;
    nummern.set(o, n);
  }
  return n;
};
function gemerkteBindung(a, teile, bauen) {
  const key = teile.map(nummer).join(" ");
  const m = a.bindungen ??= /* @__PURE__ */ new Map();
  let g = m.get(key);
  if (!g) {
    g = bauen();
    m.set(key, g);
  }
  return g;
}
const GEWICHT = { forces: 54, moveParticles: 55, advectDye: 4, blurRelax: 4.6, blurFade: 4.6, zonalSum: 3, advect: 1.3, jacobi: 0.8 };
const laeuft = (a) => !!a.geteilt && a.geteilt.offen.length > 0;
function ausfuehren(a, alles) {
  const g = a.geteilt;
  if (!g || !g.offen.length) return;
  const enc = a.device.createCommandEncoder();
  let pass = null, summe = 0;
  while (g.offen.length && (alles || summe < g.budget)) {
    const t2 = g.offen.shift();
    summe += t2.w;
    if (t2.kopie) {
      pass?.end();
      pass = null;
      t2.kopie(enc);
    } else {
      pass ??= enc.beginComputePass();
      t2.rechne(pass);
    }
  }
  pass?.end();
  a.device.queue.submit([enc.finish()]);
}
const abschliessen = (a) => ausfuehren(a, true);
function aufnehmen(a) {
  const g = a.geteilt;
  const flowAlt = a.flowMode() === "fluid" ? a.vel[a.vc] : a.flow;
  const dyeAlt = a.dye[a.dc], prsAlt = a.prs[a.pc];
  if (!g.zeigFlow || g.zeigFlow.n !== flowAlt.n) {
    g.zeigFlow?.tex.destroy();
    g.zeigFlow = a.cubeField(flowAlt.n);
  }
  if (!g.zeigPrs || g.zeigPrs.n !== prsAlt.n) {
    g.zeigPrs?.tex.destroy();
    g.zeigPrs = a.cubeField(prsAlt.n);
  }
  const zf = g.zeigFlow, zp = g.zeigPrs;
  const liste = [{ w: 0, kopie: (e) => {
    e.copyTextureToTexture({ texture: flowAlt.tex }, { texture: zf.tex }, [zf.n, zf.n, 6]);
    e.copyTextureToTexture({ texture: prsAlt.tex }, { texture: zp.tex }, [zp.n, zp.n, 6]);
  } }];
  let pipe, bg;
  const pass = {
    setPipeline: (p) => {
      pipe = p;
    },
    setBindGroup: (_i, b) => {
      bg = b;
    },
    dispatchWorkgroups: (x, y = 1, z = 1) => {
      const p = pipe, b = bg, name = Object.keys(a.pipes).find((n) => a.pipes[n] === p) ?? "";
      liste.push({ w: x * y * z * (GEWICHT[name] ?? 1), rechne: (c) => {
        c.setPipeline(p);
        c.setBindGroup(0, b);
        c.dispatchWorkgroups(x, y, z);
      } });
    },
    end: () => {
    }
  };
  const enc = {
    beginComputePass: () => pass,
    copyTextureToTexture: (s, d, n) => {
      liste.push({ w: 0, kopie: (e) => e.copyTextureToTexture(s, d, n) });
    }
  };
  a.simStep(enc);
  g.offen = liste;
  g.dye = dyeAlt;
  g.flow = zf;
  g.prs = zp;
}
function verteilt(a, n) {
  const g = a.geteilt ??= { offen: [], budget: 0, seit: 0, jeSchritt: 1 };
  g.seit++;
  if (n > 0) {
    abschliessen(a);
    for (let k = 1; k < n; k++) a.submitStep();
    g.jeSchritt = Math.max(1, Math.min(8, g.seit));
    g.seit = 0;
    aufnehmen(a);
    g.budget = g.offen.reduce((s, t2) => s + t2.w, 0) / g.jeSchritt;
  }
  ausfuehren(a, false);
}
function verteilenAus(a) {
  if (!a.geteilt) return;
  abschliessen(a);
  a.geteilt.zeigFlow?.tex.destroy();
  a.geteilt.zeigPrs?.tex.destroy();
  a.geteilt = null;
}
function felderNeu(a) {
  if (a.geteilt) a.geteilt.offen = [];
  a.bindungen = void 0;
}
function gezeigt(a, flow) {
  const g = a.geteilt;
  if (g && g.offen.length && g.dye) return { dye: g.dye, flow: g.flow, prs: g.prs };
  return { dye: a.dye[a.dc], flow, prs: a.prs[a.pc] };
}
const RENDER_BASIS = (
  /* wgsl */
  `
// Planeten-Darstellung: ein Vollbild-Dreieck, jeder Pixel schneidet seinen Sichtstrahl
// mit dem abgeplatteten Planeten und der Ringebene. Keine Meshes, keine Bilddateien.

struct R {
  invViewProj: mat4x4f,
  camPos: vec4f,
  body0: vec4f, body1: vec4f, body2: vec4f,   // Welt -> Körper (Zeilen)
  sun: vec4f,       // xyz Richtung (Welt), w Intensität
  atmo: vec4f,      // rgb Farbe, w Stärke
  p0: vec4f,        // x Abplattung, y Relief, z Randverdunkelung, w Ansicht
  p1: vec4f,        // x Kartenmodus, y Ring innen, z Ring außen, w Ring-Deckkraft
  p2: vec4f,        // x Seitenverhältnis, y Zeit, z Belichtung, w Farbstoff-Auflösung
  ringColor: vec4f, // rgb, w Ringfaden-Kontrast
  p3: vec4f,        // x Fluss-Skala für Debug-Ansichten, y Pixelwinkel (rad), z Himmelskarte N, w Milchstraße
  p4: vec4f,        // x Sterne, y Mehrstufig: Grobanteil (0 = aus), z Feinanteil, w Pixel-Anpassung
  p5: vec4f,        // x Tiefe aus Physik an/aus, y Stärke, z Quelle (0 Druck, 1 Wirbelstärke), w Gitter
  p6: vec4f,        // x Parallaxe an/aus, y Höhe, z Eigenschatten, w Größe (Mehrstufig)
  p7: vec4f,        // x Dämmerung (0 wie v0.4, 1 aus, 2 weich), y Randschimmer (0 wie v0.4, 1 weich, 2 aus)
  p8: vec4f,        // Argh-Volumen: x an/aus, y Mix-Faktor f, z Dichte σ (je Planetenradius), w Anisotropie g
};

@group(0) @binding(0) var<uniform> U: R;
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var dyeTex: texture_cube<f32>;
@group(0) @binding(3) var velTex: texture_cube<f32>;
@group(0) @binding(4) var auxTex: texture_cube<f32>;
@group(0) @binding(5) var prsTex: texture_cube<f32>;
@group(0) @binding(6) var skyTex: texture_2d_array<f32>;   // gemeinsamer Himmel (src/sky)
@group(0) @binding(8) var lumTex: texture_cube<f32>;        // Helligkeit des Farbstoffs (nur mehrstufiges Relief, darstellung.ts helligkeit)

const PI = 3.14159265359;

struct VOut { @builtin(position) pos: vec4f, @location(0) ndc: vec2f };

@vertex
fn vs(@builtin(vertex_index) i: u32) -> VOut {
  let xy = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0;
  var o: VOut;
  o.pos = vec4f(xy, 0.0, 1.0);
  o.ndc = xy;
  return o;
}

fn toBody(v: vec3f) -> vec3f { return vec3f(dot(U.body0.xyz, v), dot(U.body1.xyz, v), dot(U.body2.xyz, v)); }

fn hash21(p: vec2f) -> f32 {
  var q = fract(p * vec2f(123.34, 456.21));
  q += dot(q, q + 45.32);
  return fract(q.x * q.y);
}

fn tangentBasis(p: vec3f) -> mat2x3f {
  let helper = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(p.y) < 0.9);
  let e1 = normalize(cross(helper, p));
  return mat2x3f(e1, cross(p, e1));
}

fn east(p: vec3f) -> vec3f {
  let e = cross(vec3f(0.0, 1.0, 0.0), p);
  let l = length(e);
  return select(vec3f(1.0, 0.0, 0.0), e / l, l > 1e-5);
}

// Ellipsoid x² + (y/c)² + z² = 1 mit c = 1 − Abplattung. Rückgabe: t oder −1.
fn hitPlanet(o: vec3f, d: vec3f) -> f32 {
  let c = 1.0 - U.p0.x;
  let s = vec3f(1.0, 1.0 / c, 1.0);
  let os = o * s; let ds = d * s;
  let a = dot(ds, ds);
  let b = dot(os, ds);
  let k = dot(os, os) - 1.0;
  let disc = b * b - a * k;
  if (disc < 0.0) { return -1.0; }
  let t = (-b - sqrt(disc)) / a;
  return select(-1.0, t, t > 0.0);
}

fn aces(x: vec3f) -> vec3f {
  let a = 2.51; let b = 0.03; let c = 2.43; let d = 0.59; let e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), vec3f(0.0), vec3f(1.0));
}
fn luminance(c: vec3f) -> f32 { return dot(c, vec3f(0.3, 0.59, 0.11)); }
fn lumAt(q: vec3f) -> f32 { return luminance(textureSampleLevel(dyeTex, samp, q, 0.0).rgb); }

@fragment
fn fs(vin: VOut) -> @location(0) vec4f {
  let mode = i32(U.p0.w);

  // Kartenansicht: flache Weltkarte (equirektangulär) des ganzen Planeten.
  if (U.p1.x > 0.5) { return hook_karte(vin.ndc, mode); }

  let wp = U.invViewProj * vec4f(vin.ndc, 1.0, 1.0);
  let dir = normalize(wp.xyz / wp.w - U.camPos.xyz);
  let o = toBody(U.camPos.xyz);
  let d = toBody(dir);
  let sun = normalize(toBody(U.sun.xyz));
  let c = 1.0 - U.p0.x;

  var col = vec3f(0.0);
  var tPlanet = hitPlanet(o, d);
  // Baustein „Argh-Volumen“ (aus: nichts ändert sich): Haut eines Dichtefelds statt glatter Oberfläche, Silhouette buckelig
  let argh = hook_argh(o, d, sun, c, tPlanet, mode);
  if (argh.an == 2) { tPlanet = -1.0; }
  if (argh.an == 1) { tPlanet = argh.t; }

  // Atmosphärensaum außerhalb der Planetenscheibe.
  if (tPlanet < 0.0) {
    // Himmel nur für Pixel, die den Planeten verfehlen: auf dem Planeten wurde er bisher gerechnet und danach überschrieben
    // (Messung 26.11., iGPU: Himmel kostet ~1 ms je Bild bei 1175×1000).
    col = hook_saum_aussen(hook_himmel(dir), o, d, sun, c);
  } else if (argh.an == 1) {
    col = argh.farbe;
  } else {
    let hp = o + d * tPlanet;
    let hs = hp * vec3f(1.0, 1.0 / c, 1.0);
    let q0 = normalize(hs);
    var n = normalize(hp * vec3f(1.0, 1.0 / (c * c), 1.0));

    // Modul Parallaxe: Sichtstrahl in die Höhenkarte hinein verfolgen (Parallax Occlusion Mapping, Tatarchuk 2006)
    let pom = hook_parallaxe(q0, d, n, sun, mode);
    let q = pom.q;
    let pomShadow = pom.schatten;
    var albedo = surface(q, mode);
    if (mode == 0) {
      // Modul Tiefe aus der Physik: Normale nach dem Gefälle von Druck bzw. ζ/f
      n = hook_tiefe(q, n);
      // Relief aus der Helligkeit, einfach oder mehrstufig
      n = hook_relief(q, d, n, tPlanet);
      let v = -d;
      let ndl = dot(n, sun);
      let ndv = max(dot(n, v), 1e-3);
      let k = U.p0.z;
      // Minnaert-Randverdunkelung, k = 1 ist Lambert.
      var light = pow(max(ndl, 0.0), k) * pow(ndv, k - 1.0);
      light *= pomShadow;
      // Dämmerungssaum (Modul „Dämmerung“; 0 = wie v0.4)
      light = hook_daemmerung(light, ndl);
      // Schatten der Ringe auf dem Planeten
      light = hook_ringschatten(light, hp, sun);
      // Modul „Randschimmer“
      let rim = hook_randschimmer(ndv, ndl);
      col = albedo * light * U.sun.w + U.atmo.rgb * rim * U.sun.w;
    } else {
      col = albedo;
    }
  }

  // Ringe: vor dem Planeten drübermischen, dahinter verdeckt.
  col = hook_ringe(col, o, d, sun, tPlanet, mode);

  var outc = col;
  if (mode == 0) { outc = aces(col * U.p2.z); }
  return hook_ausgabe(pow(outc, vec3f(1.0 / 2.2)), tPlanet >= 0.0);
}
`
);
const KARTE = (
  /* wgsl */
  `
fn hook_karte(ndc: vec2f, mode: i32) -> vec4f {
  let uv = ndc * 0.5 + 0.5;
  let lon = (uv.x - 0.5) * 2.0 * PI;
  let lat = (uv.y - 0.5) * PI;
  let q = vec3f(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
  var c = surface(q, mode);
  if (mode == 0) { c = aces(c * U.p2.z * 0.9); }
  return vec4f(pow(c, vec3f(1.0 / 2.2)), 1.0);
}
`
);
const KARTE_AUS = (
  /* wgsl */
  `
fn hook_karte(ndc: vec2f, mode: i32) -> vec4f { return vec4f(0.0); }
`
);
const ATMOSAUM = (
  /* wgsl */
  `
fn hook_saum_aussen(col0: vec3f, o: vec3f, d: vec3f, sun: vec3f, c: f32) -> vec3f {
  var col = col0;
    let tc = max(-dot(o, d), 0.0);
    let cp = o + d * tc;
    let ce = cp * vec3f(1.0, 1.0 / c, 1.0);
    let h = length(ce) - 1.0;
    let lit = smoothstep(-0.3, 0.4, dot(normalize(cp), sun));
    col += U.atmo.rgb * exp(-max(h, 0.0) / 0.025) * U.atmo.w * lit * U.sun.w;
  return col;
}
`
);
const ATMOSAUM_AUS = (
  /* wgsl */
  `
fn hook_saum_aussen(col0: vec3f, o: vec3f, d: vec3f, sun: vec3f, c: f32) -> vec3f { return col0; }
`
);
const RINGE = (
  /* wgsl */
  `
fn smoothHash(x: f32, salt: f32) -> f32 {
  let i = floor(x);
  let f = fract(x);
  return mix(hash21(vec2f(i, salt)), hash21(vec2f(i + 1.0, salt)), f * f * (3.0 - 2.0 * f));
}

// footprint: Breite eines Bildschirmpixels auf der Ringebene (in Planetenradien).
// Feinstruktur, die schmaler als ein Pixel ist, wird ausgeblendet statt zu flimmern.
fn ringDensity(r: f32, footprint: f32) -> f32 {
  let inner = U.p1.y; let outer = U.p1.z;
  if (r < inner || r > outer || outer <= inner) { return 0.0; }
  let x = (r - inner) / (outer - inner);
  // Grobe Struktur: dichter Hauptring, Lücke wie die Cassini-Teilung, schwacher Außenring.
  var d = smoothstep(0.0, 0.08, x) * (1.0 - smoothstep(0.93, 1.0, x));
  d *= mix(0.35, 1.0, smoothstep(0.18, 0.35, x));
  d *= 1.0 - 0.9 * (smoothstep(0.60, 0.62, x) - smoothstep(0.66, 0.68, x));
  d *= 1.0 - 0.6 * (smoothstep(0.86, 0.865, x) - smoothstep(0.87, 0.875, x));
  let span = footprint / (outer - inner);
  let fineW = 1.0 - smoothstep(0.5 / 420.0, 2.0 / 420.0, span);
  let coarseW = 1.0 - smoothstep(0.5 / 90.0, 2.0 / 90.0, span);
  let fine = mix(0.5, smoothHash(x * 420.0, 3.0), fineW) * 0.5 + mix(0.5, smoothHash(x * 90.0, 7.0), coarseW) * 0.5;
  d *= mix(1.0, fine * 1.4 + 0.3 * (1.0 - fineW), U.ringColor.w);
  return clamp(d, 0.0, 1.0) * U.p1.w;
}
fn hook_ringschatten(light0: f32, hp: vec3f, sun: vec3f) -> f32 {
  var light = light0;
  if (U.p1.w > 0.0 && abs(sun.y) > 1e-4) {
    let tr = -hp.y / sun.y;
    if (tr > 0.0) {
      let rp = hp + sun * tr;
      light *= 1.0 - 0.85 * ringDensity(length(rp.xz), 0.02);
    }
  }
  return light;
}
fn hook_ringe(col0: vec3f, o: vec3f, d: vec3f, sun: vec3f, tPlanet: f32, mode: i32) -> vec3f {
  var col = col0;
  if (U.p1.w > 0.0 && abs(d.y) > 1e-5 && mode == 0) {
    let tr = -o.y / d.y;
    if (tr > 0.0 && (tPlanet < 0.0 || tr < tPlanet)) {
      let rp = o + d * tr;
      let footprint = tr * U.p3.y / max(abs(d.y), 0.02);
      let dens = ringDensity(length(rp.xz), footprint);
      if (dens > 0.0) {
        var lit = 0.35 + 0.65 * abs(sun.y);
        if (hitPlanet(rp + sun * 1e-3, sun) > 0.0) { lit *= 0.08; }
        let rc = U.ringColor.rgb * lit * U.sun.w;
        col = mix(col, rc, dens);
      }
    }
  }
  return col;
}
`
);
const RINGE_AUS = (
  /* wgsl */
  `
fn hook_ringschatten(light0: f32, hp: vec3f, sun: vec3f) -> f32 { return light0; }
fn hook_ringe(col0: vec3f, o: vec3f, d: vec3f, sun: vec3f, tPlanet: f32, mode: i32) -> vec3f { return col0; }
`
);
const ANSICHTEN = (
  /* wgsl */
  `
fn diverging(v: f32) -> vec3f {
  let t = clamp(v, -1.0, 1.0);
  let neg = vec3f(0.15, 0.45, 0.95);
  let pos = vec3f(0.95, 0.35, 0.15);
  return mix(vec3f(0.06), select(neg, pos, t > 0.0), abs(t));
}

// Farbe einer Stelle auf der Kugel je nach Ansicht.
fn surface(q: vec3f, mode: i32) -> vec3f {
  let fs = U.p3.x;
  if (mode == 1) {
    let v = textureSampleLevel(velTex, samp, q, 0.0).xyz;
    let tb = mat2x3f(east(q), cross(q, east(q)));
    let e = dot(v, tb[0]) * fs;
    let n = dot(v, tb[1]) * fs;
    return vec3f(0.5 + 0.5 * clamp(e, -1.0, 1.0), 0.5 + 0.5 * clamp(n, -1.0, 1.0), 0.6) * min(1.0, length(vec2f(e, n)) * 1.5 + 0.15);
  }
  if (mode == 2) { return diverging(textureSampleLevel(auxTex, samp, q, 0.0).x * fs * 0.015); }
  // Gespeichert ist die Druckkorrektur pro Schritt (Δt·P); P ≈ f·U·L, daher Skala 60·fs²/4.
  if (mode == 3) { return diverging(textureSampleLevel(prsTex, samp, q, 0.0).x * 60.0 * fs * fs * 0.25); }
  return textureSampleLevel(dyeTex, samp, q, 0.0).rgb;
}
`
);
const ANSICHTEN_AUS = (
  /* wgsl */
  `
fn surface(q: vec3f, mode: i32) -> vec3f { return textureSampleLevel(dyeTex, samp, q, 0.0).rgb; }
`
);
const TIEFE_FUNK = (
  /* wgsl */
  `
// Wirbelstärke ζ aus dem Wind (geht in beiden Rechenmodellen)
fn zetaAt(q: vec3f, e: f32) -> f32 {
  let tb = tangentBasis(q);
  let a = dot(textureSampleLevel(velTex, samp, normalize(q + tb[0] * e), 0.0).xyz, tb[1]);
  let b = dot(textureSampleLevel(velTex, samp, normalize(q - tb[0] * e), 0.0).xyz, tb[1]);
  let c = dot(textureSampleLevel(velTex, samp, normalize(q + tb[1] * e), 0.0).xyz, tb[0]);
  let d = dot(textureSampleLevel(velTex, samp, normalize(q - tb[1] * e), 0.0).xyz, tb[0]);
  return (a - b - c + d) / (2.0 * e);
}
// Tiefe aus der Physik: Hochdruck-Wirbel wölben sich, Tiefdruck-Wirbel sind Senken.
// Druck (nur Stable Fluids) oder Wirbelstärke geteilt durch Coriolis (geostrophisch, beide Modelle).
fn depthAt(q: vec3f) -> f32 {
  let fs = U.p3.x;
  if (U.p5.z < 0.5) { return textureSampleLevel(prsTex, samp, q, 0.0).x * 60.0 * fs * fs * 0.25; }
  let f = select(-1.0, 1.0, q.y >= 0.0) * max(abs(q.y), 0.15);
  return -zetaAt(q, 1.5 / U.p5.w) * fs * 0.015 / f * 0.3;
}
`
);
const TIEFE = (
  /* wgsl */
  `
fn hook_tiefe(q: vec3f, n0: vec3f) -> vec3f {
  var n = n0;
  if (U.p5.x > 0.5) {
      let tb = tangentBasis(q);
      let e = 2.0 / U.p5.w;
      let gx = depthAt(normalize(q + tb[0] * e)) - depthAt(normalize(q - tb[0] * e));
      let gy = depthAt(normalize(q + tb[1] * e)) - depthAt(normalize(q - tb[1] * e));
      n = normalize(n - (tb[0] * gx + tb[1] * gy) * U.p5.y * 0.5);
  }
  return n;
}
`
);
const TIEFE_AUS = (
  /* wgsl */
  `
fn hook_tiefe(q: vec3f, n0: vec3f) -> vec3f { return n0; }
`
);
const PARALLAXE = (
  /* wgsl */
  `
// Höhe 0..1 für die Parallaxe: Helligkeit (wie Relief) plus Tiefe aus der Physik, falls an
fn pomHeight(q: vec3f) -> f32 {
  var h = (lumAt(q) - 0.55) * 3.0 * min(U.p0.y, 1.0);
  if (U.p5.x > 0.5) { h += depthAt(q) * U.p5.y; }
  return clamp(0.5 + 0.5 * h, 0.0, 1.0);
}
struct PomOut { q: vec3f, schatten: f32 }
fn hook_parallaxe(q0: vec3f, d: vec3f, n: vec3f, sun: vec3f, mode: i32) -> PomOut {
  var q = q0;
  var pomShadow = 1.0;
  if (mode == 0 && U.p6.x > 0.5) {
    let v0 = -d;
    let nv = max(dot(v0, n), 0.15);
    let H = U.p6.y * 0.003;
    let dirT = -(v0 - n * dot(v0, n)) / nv;
    for (var i = 1; i <= 24; i++) {
      let rd = H * f32(i) / 24.0;
      let qi = normalize(q0 + dirT * rd);
      if (rd >= H * (1.0 - pomHeight(qi))) { q = qi; break; }
    }
    // Eigenschatten: vom Treffer Richtung Sonne laufen. Der Strahl steigt mit der Sonnenhöhe (tan) UND die Kugel
    // krümmt sich unter ihm weg (t²/2 bei Radius 1). Ohne Krümmung würde nahe der Tag-Nacht-Grenze alles
    // abgeschattet (flache Scheibe statt Kugel) – das war die harte Linie. Schattenlänge höchstens H/tan.
    let nl = dot(sun, n);
    if (U.p6.z > 0.0 && nl > 0.0) {
      let sd = sun - n * nl;
      let sl = length(sd);
      if (sl > 1e-4) {
        let sT = sd / sl;
        let tanE = nl / max(sl, 1e-3);
        let maxT = min(H / max(tanE, 0.02), 0.03);
        let h0 = pomHeight(q) * H;
        var occ = 0.0;
        for (var j = 1; j <= 12; j++) {
          let t = maxT * f32(j) / 12.0;
          let ray = h0 + t * tanE + 0.5 * t * t;
          let hs = pomHeight(normalize(q + sT * t)) * H;
          // weicher Halbschatten: je tiefer der Strahl unter dem Gelände, desto dunkler
          occ = max(occ, clamp((hs - ray) / (0.25 * H), 0.0, 1.0));
        }
        pomShadow = 1.0 - 0.7 * clamp(occ * U.p6.z, 0.0, 1.0);
      }
    }
  }
  return PomOut(q, pomShadow);
}
`
);
const PARALLAXE_AUS = (
  /* wgsl */
  `
struct PomOut { q: vec3f, schatten: f32 }
fn hook_parallaxe(q0: vec3f, d: vec3f, n: vec3f, sun: vec3f, mode: i32) -> PomOut { return PomOut(q0, 1.0); }
`
);
const RELIEF_MEHRSTUFIG = (
  /* wgsl */
  `
// Würfeltextur-Abtastung braucht keine Einheitsrichtung: die Seitenwahl teilt durch die Hauptachse (Vulkan-Spezifikation,
// „Cube Map Face Selection and Transformations“: s = ½(s_c/|m_a| + 1)), daher kein normalize() vor lumAt.
// Helligkeit aus dem vorberechneten r16float-Würfel (darstellung.ts helligkeit): gleicher Wert wie lumAt, eine Komponente statt vier
fn lumR(q: vec3f) -> f32 { return textureSampleLevel(lumTex, samp, q, 0.0).r; }
// Helligkeit, über ein Kreuz der Breite s gemittelt (grobe Stufe ohne Mipmaps)
fn lumBlur(q: vec3f, tb: mat2x3f, s: f32) -> f32 {
  return 0.25 * (lumR(q + tb[0] * s) + lumR(q - tb[0] * s) + lumR(q + tb[1] * s) + lumR(q - tb[1] * s));
}
fn hook_relief(q: vec3f, d: vec3f, n0: vec3f, tPlanet: f32) -> vec3f {
  var n = n0;
    if (U.p0.y > 0.0 && U.p4.y > 0.0) {
      let tb = tangentBasis(q);
      let foot = tPlanet * U.p3.y / max(dot(-d, n), 0.2);
      let e0 = max(3.0 / U.p2.w, foot * 1.5 * U.p4.w);
      let fx = lumR(q + tb[0] * e0) - lumR(q - tb[0] * e0);
      let fy = lumR(q + tb[1] * e0) - lumR(q - tb[1] * e0);
      var gx = fx * U.p4.z;
      var gy = fy * U.p4.z;
      for (var k = 0; k < 2; k++) {
        let s = e0 * U.p6.w * select(16.0, 4.0, k == 0);
        // Unterschied über die breitere Strecke auf die Steigung der feinen Stufe umrechnen (×e₀/s), mit √ statt linear,
        // damit große Strukturen etwas mehr Tiefe behalten als ihre reine Steigung
        let w = U.p4.y * 0.5 * sqrt(e0 / s);
        // Mitte des Kreuzes ohne normalize(): q und tb sind Einheitsvektoren und stehen senkrecht (tangentBasis), also |q ± tb·s| = √(1+s²);
        // das Kreuz um die unnormierte Mitte mit √(1+s²) mal breiter zeigt in dieselben Richtungen (Würfelabtastung, siehe oben)
        let sb = s * 0.5 * sqrt(1.0 + s * s);
        gx += (lumBlur(q + tb[0] * s, tb, sb) - lumBlur(q - tb[0] * s, tb, sb)) * w;
        gy += (lumBlur(q + tb[1] * s, tb, sb) - lumBlur(q - tb[1] * s, tb, sb)) * w;
      }
      n = normalize(n - (tb[0] * gx + tb[1] * gy) * U.p0.y * 3.0);
    }
  return n;
}
`
);
const RELIEF_EINFACH = (
  /* wgsl */
  `
fn hook_relief(q: vec3f, d: vec3f, n0: vec3f, tPlanet: f32) -> vec3f {
  var n = n0;
  if (U.p0.y > 0.0) {
      let tb = tangentBasis(q);
      let e = 3.0 / U.p2.w;
      let lx = luminance(surface(normalize(q + tb[0] * e), 0)) - luminance(surface(normalize(q - tb[0] * e), 0));
      let ly = luminance(surface(normalize(q + tb[1] * e), 0)) - luminance(surface(normalize(q - tb[1] * e), 0));
      n = normalize(n - (tb[0] * lx + tb[1] * ly) * U.p0.y * 3.0);
    }
  return n;
}
`
);
const RELIEF_AUS = (
  /* wgsl */
  `
fn hook_relief(q: vec3f, d: vec3f, n0: vec3f, tPlanet: f32) -> vec3f { return n0; }
`
);
const DAEMMERUNG_V04 = (
  /* wgsl */
  `
fn hook_daemmerung(light0: f32, ndl: f32) -> f32 {
  var light = light0;
  light += smoothstep(0.12, -0.05, ndl) * smoothstep(-0.25, 0.0, ndl) * 0.05;
  return light;
}
`
);
const DAEMMERUNG_WEICH = (
  /* wgsl */
  `
fn hook_daemmerung(light0: f32, ndl: f32) -> f32 {
  var light = light0;
  // weich: fällt nur ab, ohne Buckel (Maximum zweier steigender Kurven), Stärke nach Atmosphäre
  light = max(light, smoothstep(-0.25, 0.12, ndl) * 0.05 * U.atmo.w / 0.35);
  return light;
}
`
);
const DAEMMERUNG_AUS = (
  /* wgsl */
  `
fn hook_daemmerung(light0: f32, ndl: f32) -> f32 { return light0; }
`
);
const RAND_V04 = (
  /* wgsl */
  `
fn hook_randschimmer(ndv: f32, ndl: f32) -> f32 {
  return pow(1.0 - ndv, 3.0) * U.atmo.w * smoothstep(-0.2, 0.3, ndl);
}
`
);
const RAND_WEICH = (
  /* wgsl */
  `
fn hook_randschimmer(ndv: f32, ndl: f32) -> f32 {
  return pow(1.0 - ndv, 5.0) * U.atmo.w * sqrt(clamp(ndl + 0.1, 0.0, 1.0));
}
`
);
const RAND_AUS = (
  /* wgsl */
  `
fn hook_randschimmer(ndv: f32, ndl: f32) -> f32 { return 0.0; }
`
);
const HIMMEL_GAS = (
  /* wgsl */
  `
fn hook_himmel(dir: vec3f) -> vec3f { return skyColor(skyTex, samp, dir, U.p3.y, U.p3.z, U.p3.w, U.p4.x); }
`
);
const HIMMEL_GAS_AUS = (
  /* wgsl */
  `
fn hook_himmel(dir: vec3f) -> vec3f { return vec3f(0.0); }
`
);
const DURCHSICHTIG = (
  /* wgsl */
  `
fn hook_ausgabe(c: vec3f, treffer: bool) -> vec4f {
  let a = select(clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0), 1.0, treffer);
  return vec4f(c, a);
}
`
);
const DURCHSICHTIG_AUS = (
  /* wgsl */
  `
fn hook_ausgabe(c: vec3f, treffer: bool) -> vec4f { return vec4f(c, 1.0); }
`
);
const ARGH = (
  /* wgsl */
  `
struct ArghOut { an: i32, t: f32, farbe: vec3f };   // an: 0 = Baustein aus, 1 = Haut getroffen, 2 = Strahl streift durch die Schale (Himmel/Saum)
fn arghDicht(hs: vec3f) -> f32 {
  let f = U.p8.y;
  let C = textureSampleLevel(dyeTex, samp, normalize(hs), 0.0).rgb;      // Image Texture → live Farbstoff
  return select(0.0, U.p8.z, length(hs * (1.0 - f + f * C)) <= 1.0 - f);
}
fn arghHg(cosT: f32, g: f32) -> f32 { let d = 1.0 + g * g - 2.0 * g * cosT; return (1.0 - g * g) / pow(max(d, 1e-4), 1.5); }   // 4π · Henyey-Greenstein
fn hook_argh(o: vec3f, d: vec3f, sun: vec3f, c: f32, tPlanet: f32, mode: i32) -> ArghOut {
  var r = ArghOut(0, -1.0, vec3f(0.0));
  if (mode != 0 || U.p8.x < 0.5 || tPlanet < 0.0) { return r; }
  let f = U.p8.y; let s = vec3f(1.0, 1.0 / c, 1.0);
  let os = o * s; let ds = d * s; let a = dot(ds, ds); let b = dot(os, ds);
  let rin = 1.0 - f;                                                     // innerhalb |hs| < 1 − f ist alles dicht (C ≤ 1)
  let din = b * b - a * (dot(os, os) - rin * rin);
  var tEnd = (-b + sqrt(max(b * b - a * (dot(os, os) - 1.0), 0.0))) / a;  // Austritt aus der äußeren Hülle
  if (din > 0.0) { tEnd = (-b - sqrt(din)) / a; }                         // oder Eintritt in den dichten Kern
  let N = 48; let h = (tEnd - tPlanet) / f32(N);
  var lo = tPlanet; var hi = tEnd; var hit = false;
  for (var i = 1; i <= N; i++) {
    let t = tPlanet + h * f32(i);
    if (arghDicht((o + d * t) * s) > 0.0) { hi = t; hit = true; break; }
    lo = t;
  }
  if (!hit && din <= 0.0) { r.an = 2; return r; }                         // buckelige Silhouette: vorbei
  for (var k = 0; k < 6; k++) { let m = 0.5 * (lo + hi); if (arghDicht((o + d * m) * s) > 0.0) { hi = m; } else { lo = m; } }
  let p = o + d * (hi + 0.5 / max(U.p8.z, 1.0));                          // erster Streupunkt: ½ freie Weglänge in der Haut
  // Schattenstrahl (sunT): exp(−∫σ ds) bis zur äußeren Hülle, 24 Schritte, Abbruch bei τ > 12 wie im Nachbau
  let ps = p * s; let su = sun * s; let a2 = dot(su, su); let b2 = dot(ps, su);
  let te = max((-b2 + sqrt(max(b2 * b2 - a2 * (dot(ps, ps) - 1.0), 0.0))) / a2, 0.0);
  let h2 = te / 24.0; var tau = 0.0;
  for (var j = 0; j < 24; j++) { tau += arghDicht((p + sun * (h2 * (f32(j) + 0.5))) * s) * h2; if (tau > 12.0) { break; } }
  let C = textureSampleLevel(dyeTex, samp, normalize(p * s), 0.0).rgb;    // Albedo = HSV(C), Hue/Sat/Val neutral
  let licht = exp(-tau) * arghHg(dot(-sun, d), U.p8.w) * U.sun.w;
  r.an = 1; r.t = hi; r.farbe = C * hook_ringschatten(licht, p, sun);
  return r;
}
`
);
const ARGH_AUS = (
  /* wgsl */
  `
struct ArghOut { an: i32, t: f32, farbe: vec3f };
fn hook_argh(o: vec3f, d: vec3f, sun: vec3f, c: f32, tPlanet: f32, mode: i32) -> ArghOut { return ArghOut(0, -1.0, vec3f(0.0)); }
`
);
function renderVarianten(p, S2) {
  return {
    himmel: S2.nebula > 0 || S2.stars > 0,
    karte: S2.map,
    saum: S2.atmosphere > 0 && p.atmosphereStrength > 0,
    ringe: !!p.rings && p.rings.opacity > 0,
    ansichten: S2.view !== 0,
    durchsichtig: S2.transparent,
    tiefe: S2.depthOn,
    parallaxe: S2.pomOn,
    argh: S2.arghOn,
    relief: S2.relief > 0 ? S2.reliefMulti && S2.reliefCoarse > 0 ? "mehrstufig" : "einfach" : "aus",
    daemmerung: S2.twilight,
    rand: S2.rimGlow
  };
}
function renderCode(v) {
  let c = "";
  if (v.himmel) c += SKY_DRAW_WGSL;
  c += RENDER_BASIS;
  c += v.himmel ? HIMMEL_GAS : HIMMEL_GAS_AUS;
  c += v.ansichten ? ANSICHTEN : ANSICHTEN_AUS;
  c += v.durchsichtig ? DURCHSICHTIG : DURCHSICHTIG_AUS;
  c += v.karte ? KARTE : KARTE_AUS;
  c += v.saum ? ATMOSAUM : ATMOSAUM_AUS;
  c += v.ringe ? RINGE : RINGE_AUS;
  c += v.argh ? ARGH : ARGH_AUS;
  if (v.tiefe || v.parallaxe) c += TIEFE_FUNK;
  c += v.tiefe ? TIEFE : TIEFE_AUS;
  c += v.parallaxe ? PARALLAXE : PARALLAXE_AUS;
  c += v.relief === "mehrstufig" ? RELIEF_MEHRSTUFIG : v.relief === "einfach" ? RELIEF_EINFACH : RELIEF_AUS;
  c += v.daemmerung === "v04" ? DAEMMERUNG_V04 : v.daemmerung === "soft" ? DAEMMERUNG_WEICH : DAEMMERUNG_AUS;
  c += v.rand === "v04" ? RAND_V04 : v.rand === "soft" ? RAND_WEICH : RAND_AUS;
  return c;
}
function kameraPose(app, spin) {
  const w = app.W, h = app.H;
  const cy = Math.cos(app.cam.pitch), sy = Math.sin(app.cam.pitch);
  const ov = app.ansicht;
  const eye = ov ? ov.auge : [Math.sin(app.cam.yaw) * cy * app.cam.dist, sy * app.cam.dist, Math.cos(app.cam.yaw) * cy * app.cam.dist];
  const proj = perspective(32 * Math.PI / 180, w / h, 0.05, 100);
  const view = lookAt(eye, [0, 0, 0], [0, 1, 0]);
  const inv = ov ? ov.invVP : invert(multiply(proj, view));
  const m = planetRotation(app.preset.tilt * Math.PI / 180, ov ? ov.drehung : spin);
  return { inv, auge: eye, zeilen: [[m[0][0], m[1][0], m[2][0]], [m[0][1], m[1][1], m[2][1]], [m[0][2], m[1][2], m[2][2]]] };
}
const drehrate = (app) => 0.08 * app.S.spinSpeed * (9.93 / app.preset.rotationHours) * app.dir();
function writeRender(app) {
  const w = app.W, h = app.H;
  const ov = app.ansicht;
  const lauf = app.lauf;
  const pose = kameraPose(app, app.spin + (lauf ? lauf.dSpin : 0));
  const eye = pose.auge, inv = pose.inv, z = pose.zeilen;
  const a = app.S.sunAngle * Math.PI / 180;
  const sun = ov ? normalize(ov.sonne) : normalize([Math.sin(a), 0.18, Math.cos(a)]);
  const atmo = hexToLinear(app.preset.atmosphere);
  const ring = app.preset.rings;
  const rc = ring ? hexToLinear(ring.color) : [0, 0, 0];
  const d = app.renderData;
  d.set(inv, 0);
  if (lauf) {
    lauf.pose = pose;
    if (lauf.jitter) {
      const t2 = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2 * lauf.jitter[0] / lauf.ziel[0], -2 * lauf.jitter[1] / lauf.ziel[1], 0, 1]);
      d.set(multiply(inv, t2), 0);
    }
  }
  d.set([
    ...eye,
    1,
    ...z[0],
    0,
    ...z[1],
    0,
    ...z[2],
    0,
    ...sun,
    1.7 * (ov ? ov.helligkeit : 1),
    atmo[0],
    atmo[1],
    atmo[2],
    app.preset.atmosphereStrength * app.S.atmosphere,
    app.preset.oblateness,
    app.S.relief,
    app.S.limb,
    app.S.view,
    app.S.map ? 1 : 0,
    ring ? ring.inner : 0,
    ring ? ring.outer : 0,
    ring ? ring.opacity : 0,
    w / h,
    app.time,
    app.S.exposure,
    app.S.dyeRes,
    rc[0],
    rc[1],
    rc[2],
    0.6,
    1 / Math.max(app.S.jetStrength, 1e-4),
    2 * (ov ? ov.tanHalbFov : Math.tan(16 * Math.PI / 180)) / (lauf ? lauf.pixH : h),
    app.sky.ready ? app.sky.n : 0,
    app.S.nebula,
    app.S.stars,
    app.S.reliefMulti ? app.S.reliefCoarse : 0,
    app.S.reliefFine,
    app.S.reliefAdapt ? 1 : 0,
    app.S.depthOn ? 1 : 0,
    app.S.depthStrength,
    app.S.depthSource === "pressure" && app.flowMode() === "fluid" ? 0 : 1,
    app.S.velRes,
    app.S.pomOn ? 1 : 0,
    app.S.pomHeight,
    app.S.pomShadow,
    app.S.reliefSize,
    { v04: 0, off: 1, soft: 2 }[app.S.twilight] ?? 0,
    lauf ? lauf.bildNr : { v04: 0, soft: 1, off: 2 }[app.S.rimGlow] ?? 0,
    lauf ? lauf.tau : 0,
    lauf ? lauf.muster : 0,
    app.S.arghOn ? 1 : 0,
    app.S.arghMix,
    app.S.arghDensity,
    app.S.arghAniso
  ], 16);
  app.device.queue.writeBuffer(app.renderBuf, 0, d);
}
const HELL_WGSL = (
  /* wgsl */
  `
@group(0) @binding(0) var src: texture_2d_array<f32>;
struct A { @location(0) a: vec4f, @location(1) b: vec4f, @location(2) c: vec4f, @location(3) d: vec4f, @location(4) e: vec4f, @location(5) f: vec4f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0, 0.0, 1.0); }
fn l(p: vec2i, f: i32) -> vec4f { return vec4f(dot(textureLoad(src, p, f, 0).rgb, vec3f(0.3, 0.59, 0.11)), 0.0, 0.0, 1.0); }
@fragment fn fs(@builtin(position) pos: vec4f) -> A {
  let p = vec2i(pos.xy);
  return A(l(p, 0), l(p, 1), l(p, 2), l(p, 3), l(p, 4), l(p, 5));
}`
);
const hellJe = /* @__PURE__ */ new WeakMap();
function helligkeit(app, enc, dye) {
  let h = hellJe.get(app);
  if (!h) {
    const m = app.device.createShaderModule({ label: "helligkeit", code: HELL_WGSL });
    const pipe = app.device.createRenderPipeline({ layout: "auto", vertex: { module: m, entryPoint: "vs" }, fragment: { module: m, entryPoint: "fs", targets: Array(6).fill({ format: "r16float" }) }, primitive: { topology: "triangle-list" } });
    const leer = app.device.createTexture({ size: [1, 1, 6], format: "r16float", usage: GPUTextureUsage.TEXTURE_BINDING }).createView({ dimension: "cube" });
    h = { n: 0, tex: null, cube: leer, seiten: [], pipe, leer, quelle: /* @__PURE__ */ new Map() };
    hellJe.set(app, h);
  }
  if (renderVarianten(app.preset, app.S).relief !== "mehrstufig" || app.S.view !== 0) return h.leer;
  if (h.n !== dye.n) {
    h.tex?.destroy();
    h.quelle.clear();
    h.n = dye.n;
    h.tex = app.device.createTexture({ size: [dye.n, dye.n, 6], format: "r16float", usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING });
    h.cube = h.tex.createView({ dimension: "cube" });
    h.seiten = [0, 1, 2, 3, 4, 5].map((f) => h.tex.createView({ dimension: "2d", baseArrayLayer: f, arrayLayerCount: 1 }));
  }
  let bg = h.quelle.get(dye.tex);
  if (!bg) {
    if (h.quelle.size > 8) h.quelle.clear();
    bg = app.device.createBindGroup({ layout: h.pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: dye.store }] });
    h.quelle.set(dye.tex, bg);
  }
  const p = enc.beginRenderPass({ colorAttachments: h.seiten.map((view) => ({ view, loadOp: "clear", storeOp: "store" })) });
  p.setPipeline(h.pipe);
  p.setBindGroup(0, bg);
  p.draw(3);
  p.end();
  return h.cube;
}
function bildBindung(app, bild, hell, himmel = null) {
  return app.device.createBindGroup({
    layout: app.renderPipe.getBindGroupLayout(0),
    entries: [
      { binding: 0, resource: { buffer: app.renderBuf } },
      { binding: 1, resource: app.sampler },
      { binding: 2, resource: bild.dye.cube },
      { binding: 3, resource: bild.flow.cube },
      { binding: 4, resource: app.aux.cube },
      { binding: 5, resource: bild.prs.cube },
      { binding: 6, resource: app.sky.view },
      ...himmel ? [{ binding: 7, resource: himmel }] : [],
      { binding: 8, resource: hell }
    ]
  });
}
function frameOnce(app, real) {
  const ov = app.ansicht;
  app.buildRenderPipe();
  app.initIfNeeded();
  if (!app.S.fxSimSplit) verteilenAus(app);
  else if (app.S.paused) abschliessen(app);
  let flowSrc = app.flowMode() === "fluid" ? app.vel[app.vc] : app.flow;
  let n = 0;
  if (!app.S.paused) {
    app.stepAcc += (app.testTakt ? Math.max(1, app.S.timeScale) : real * 60 * Math.max(1, app.S.timeScale)) / takt(app.S);
    const cap = Math.max(1, Math.min(64, Math.floor(12 / Math.max(app.stepMs, 0.1))));
    n = Math.min(Math.floor(app.stepAcc), cap);
    app.stepAcc = Math.min(app.stepAcc - n, 2);
    if (app.S.fxSimSplit) {
      verteilt(app, n);
      flowSrc = app.flowMode() === "fluid" ? app.vel[app.vc] : app.flow;
    } else for (let k = 0; k < n; k++) flowSrc = app.submitStep();
  }
  app.achieved = app.achieved * 0.97 + (real > 0 ? n * app.dtStep() / real : 0) * 0.03;
  app.spin += n * app.dtStep() * drehrate(app);
  if (grafikNoetig(app.S)) {
    zeichneGrafik(app, flowSrc);
    return;
  }
  grafikAus(app);
  const bild = gezeigt(app, flowSrc);
  const enc = app.device.createCommandEncoder();
  app.sky.tick(enc);
  app.writeRender();
  const rbg = bildBindung(app, bild, helligkeit(app, enc, bild.dye));
  const rp = enc.beginRenderPass({
    colorAttachments: [{ view: app.targetView(), loadOp: "clear", storeOp: "store", clearValue: [0, 0, 0, app.S.transparent ? 0 : 1] }]
  });
  rp.setPipeline(app.renderPipe);
  rp.setBindGroup(0, rbg);
  if (ov?.ausschnitt) rp.setScissorRect(...ov.ausschnitt);
  rp.draw(3);
  rp.end();
  app.device.queue.submit([enc.finish()]);
}
function targetView(app) {
  if (!app.offscreen) return app.ctx.getCurrentTexture().createView();
  if (!app.target || app.target.width !== app.W || app.target.height !== app.H) {
    app.target?.destroy();
    app.target = app.device.createTexture({
      size: [app.W, app.H],
      format: "rgba8unorm",
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING
    });
  }
  return app.target.createView();
}
async function readRow(app, which, face, y) {
  const f = which === "dye" ? app.dye[app.dc] : which === "flow" ? app.flow : app.vel[app.vc];
  const bpr = Math.ceil(f.n * 8 / 256) * 256;
  const buf = app.device.createBuffer({ size: bpr, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
  const enc = app.device.createCommandEncoder();
  enc.copyTextureToBuffer({ texture: f.tex, origin: [0, y, face] }, { buffer: buf, bytesPerRow: bpr }, [f.n, 1, 1]);
  app.device.queue.submit([enc.finish()]);
  await buf.mapAsync(GPUMapMode.READ);
  const h = new Uint16Array(buf.getMappedRange().slice(0));
  buf.destroy();
  const f16 = (b) => {
    const s = b >> 15 ? -1 : 1, e = b >> 10 & 31, m = b & 1023;
    return e === 0 ? s * m * 2 ** -24 : e === 31 ? NaN : s * (1 + m / 1024) * 2 ** (e - 15);
  };
  const out = [];
  for (let x = 0; x < f.n; x++) out.push([0, 1, 2, 3].map((k) => f16(h[x * 4 + k])));
  return out;
}
async function capture(app) {
  if (!app.target) return "";
  const w = app.target.width, h = app.target.height;
  const bpr = Math.ceil(w * 4 / 256) * 256;
  const buf = app.device.createBuffer({ size: bpr * h, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
  const enc = app.device.createCommandEncoder();
  enc.copyTextureToBuffer({ texture: app.target }, { buffer: buf, bytesPerRow: bpr }, [w, h]);
  app.device.queue.submit([enc.finish()]);
  await buf.mapAsync(GPUMapMode.READ);
  const src = new Uint8Array(buf.getMappedRange());
  const img = new ImageData(w, h);
  for (let y = 0; y < h; y++) img.data.set(src.subarray(y * bpr, y * bpr + w * 4), y * w * 4);
  buf.unmap();
  buf.destroy();
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d").putImageData(img, 0, 0);
  return c.toDataURL("image/png");
}
const M_FLOATS = 80;
const BEWEGUNG = (
  /* wgsl */
  `
struct M {
  invVP: mat4x4f, vpAlt: mat4x4f, cam: vec4f, camAlt: vec4f,
  r0: vec4f, r1: vec4f, r2: vec4f, a0: vec4f, a1: vec4f, a2: vec4f,   // Welt -> Körper (Zeilen), jetzt und früher
  g: vec4f,     // x 1−Abplattung, y Δt Simulationszeit, z Mischanteil, w Verfahren (0 TAA, 1 TAAU, 2 Schachbrett, 3 Zeilen)
  j: vec4f,     // x,y Jitter in Quellpixeln, z Phase, w Verlauf gültig
  ring: vec4f,  // x innen, y außen, z Deckkraft, w 1 = seit dem vorigen Bild hat sich nichts bewegt
  s: vec4f,     // Quelle Breite/Höhe, Ziel Breite/Höhe
};
@group(0) @binding(0) var<uniform> U: array<M, 2>;
@group(0) @binding(1) var glatt: sampler;
@group(0) @binding(2) var wind: texture_cube<f32>;${VOLLBILD_VS}fn zuKoerper(k: u32, v: vec3f) -> vec3f { return vec3f(dot(U[k].r0.xyz, v), dot(U[k].r1.xyz, v), dot(U[k].r2.xyz, v)); }
// Wo lag der Inhalt dieses Pixels im früheren Bild von Block k? xy = uv dort, z = 1 wenn dort sichtbar (2: außerdem freier Himmel)
fn bewegung(k: u32, ndc: vec2f) -> vec3f {
  let wp = U[k].invVP * vec4f(ndc, 1.0, 1.0);
  let dir = normalize(wp.xyz / wp.w - U[k].cam.xyz);
  let o = zuKoerper(k, U[k].cam.xyz); let d = zuKoerper(k, dir);
  let c = U[k].g.x;
  let st = vec3f(1.0, 1.0 / c, 1.0); let os = o * st; let ds = d * st;
  let a = dot(ds, ds); let b = dot(os, ds); let disc = b * b - a * (dot(os, os) - 1.0);
  var t = -1.0; if (disc >= 0.0) { t = (-b - sqrt(disc)) / a; }
  var punkt = vec4f(0.0); var sichtbar = true; var himmel = false;
  var rt = -1.0;
  if (U[k].ring.z > 0.0 && abs(d.y) > 1e-5) {
    let tr = -o.y / d.y; let rr = length((o + d * tr).xz);
    if (tr > 0.0 && (t < 0.0 || tr < t) && rr > U[k].ring.x && rr < U[k].ring.y) { rt = tr; }
  }
  if (rt > 0.0) { punkt = vec4f(U[k].cam.xyz + dir * rt, 1.0); }
  else if (t > 0.0) {
    let q = normalize((o + d * t) * st);
    let v = textureSampleLevel(wind, glatt, q, 0.0).xyz;
    let pk = normalize(q - v * U[k].g.y) * vec3f(1.0, c, 1.0);
    let welt = U[k].a0.xyz * pk.x + U[k].a1.xyz * pk.y + U[k].a2.xyz * pk.z;
    let nk = pk * vec3f(1.0, 1.0 / (c * c), 1.0);
    let nw = U[k].a0.xyz * nk.x + U[k].a1.xyz * nk.y + U[k].a2.xyz * nk.z;
    sichtbar = dot(nw, U[k].camAlt.xyz - welt) > 0.0;
    punkt = vec4f(welt, 1.0);
  } else {
    let tc = max(-dot(o, d), 0.0);
    // Saum (e^(−h/0,025), atmosaum.ts) bis h = 0,15 starr am Planeten, weiter außen Himmel. Breite gemessen (Kamerafahrt, 0,06/0,15/0,25/0,4):
    // 0,15 liegt am nächsten am echt gerechneten Bild. Folge: Sterne in diesem Ring wandern beim Schwenken leicht falsch.
    if (length((o + d * tc) * st) - 1.0 < 0.15) { punkt = vec4f(U[k].cam.xyz + dir * tc, 1.0); }
    else { punkt = vec4f(dir, 0.0); himmel = true; }                                               // Himmel: unendlich weit
  }
  let cl = U[k].vpAlt * punkt;
  if (cl.w <= 0.0) { return vec3f(0.0); }
  let n = cl.xy / cl.w;
  let uv = vec2f(n.x * 0.5 + 0.5, 0.5 - n.y * 0.5);
  let drin = all(uv >= vec2f(0.0)) && all(uv <= vec2f(1.0));
  return vec3f(uv, select(0.0, select(1.0, 2.0, himmel), drin && sichtbar));
}
fn lade(t: texture_2d<f32>, p: vec2i) -> vec3f { return textureLoad(t, clamp(p, vec2i(0), vec2i(textureDimensions(t)) - 1), 0).rgb; }
// Der Verlauf wird mit Catmull-Rom abgetastet: schärfer als bilinear, damit sich die Unschärfe nicht aufschaukelt (Survey 6.1.1).
// Catmull-Rom (Keys a = −0,5) mit 9 statt 16 Zugriffen: die beiden mittleren Gewichte je Achse sind positiv und werden zu einem
// linear gefilterten Zugriff zusammengefasst. Gewichte und Aufbau nach Matt Pettineo (TheRealMJP), „Tex2DCatmullRom.hlsl“,
// https://gist.github.com/TheRealMJP/c83b8c0f46b63f3a88a5986f4fa982b1, MIT-Lizenz (https://gist.github.com/TheRealMJP/bc503b0b87b643d3505d41eab8b332ae);
// Technik dort nach http://vec3.ca/bicubic-filtering-in-fewer-taps/.
fn catmull(t: texture_2d<f32>, uv: vec2f) -> vec3f {
  let n = vec2f(textureDimensions(t));
  let s = uv * n - 0.5; let i = floor(s); let f = s - i;
  if (all(abs(f - round(f)) < vec2f(0.002))) { return textureLoad(t, clamp(vec2i(round(s)), vec2i(0), vec2i(n) - 1), 0).rgb; }   // auf der Texelmitte: exakt
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f)); let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f)); let w3 = f * f * (-0.5 + 0.5 * f);
  let w12 = w1 + w2;
  var x = array<f32, 3>(i.x - 0.5, i.x + 0.5 + w2.x / w12.x, i.x + 2.5); var y = array<f32, 3>(i.y - 0.5, i.y + 0.5 + w2.y / w12.y, i.y + 2.5);
  var gx = array<f32, 3>(w0.x, w12.x, w3.x); var gy = array<f32, 3>(w0.y, w12.y, w3.y);
  var summe = vec3f(0.0);
  for (var b = 0; b < 3; b++) { for (var a = 0; a < 3; a++) { summe += textureSampleLevel(t, glatt, vec2f(x[a], y[b]) / n, 0.0).rgb * gx[a] * gy[b]; } }
  return max(summe, vec3f(0.0));
}
`
);
const AUFLOESEN = BEWEGUNG + /* wgsl */
`
@group(0) @binding(3) var neu: texture_2d<f32>;
@group(0) @binding(4) var verlauf: texture_2d<f32>;
fn yc(c: vec3f) -> vec3f { return vec3f(dot(c, vec3f(0.25, 0.5, 0.25)), dot(c, vec3f(0.5, 0.0, -0.5)), dot(c, vec3f(-0.25, 0.5, -0.25))); }
fn rgb(y: vec3f) -> vec3f { return vec3f(y.x + y.y - y.z, y.x + y.z, y.x - y.y - y.z); }
// Verlauf auf der Strecke vom (in den Kasten geklemmten) neuen Wert zum alten bis an den Kasten kürzen (Survey 4.2, „clipping“)
fn kappen(alt: vec3f, jetzt: vec3f, lo: vec3f, hi: vec3f) -> vec3f {
  let a = clamp(jetzt, lo, hi); let r = alt - a; var t = 1.0;
  for (var k = 0; k < 3; k++) { if (alt[k] > hi[k]) { t = min(t, (hi[k] - a[k]) / r[k]); } if (alt[k] < lo[k]) { t = min(t, (lo[k] - a[k]) / r[k]); } }
  return a + r * t;
}
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / U[0].s.zw;
  let m = bewegung(0u, vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0));
  let gueltig = U[0].j.w > 0.5 && m.z > 0.5;
  let art = i32(U[0].g.w);
  if (art >= 2) {   // Schachbrett (2) bzw. Zeilensprung (3): die Hälfte der Pixel ist neu, der Rest kommt rückprojiziert (Survey 5.3)
    let p = vec2i(pos.xy); let phase = i32(U[0].j.z);
    if (art == 2) { if ((p.x & 1) == ((p.y + phase) & 1)) { return vec4f(lade(neu, vec2i(p.x >> 1u, p.y)), 1.0); } }
    else if ((p.y & 1) == phase) { return vec4f(lade(neu, vec2i(p.x, p.y >> 1u)), 1.0); }
    var lo = vec3f(1e4); var hi = vec3f(-1e4); var mittel = vec3f(0.0); var n = 0.0;
    let voll = vec2i(U[0].s.zw);
    for (var i = 0; i < 4; i++) {
      var q = p + array<vec2i, 4>(vec2i(0, -1), vec2i(0, 1), vec2i(-1, 0), vec2i(1, 0))[i];
      if (art == 3 && i >= 2) { break; }
      if (any(q < vec2i(0)) || any(q >= voll)) { continue; }
      let c = lade(neu, select(vec2i(q.x, q.y >> 1u), vec2i(q.x >> 1u, q.y), art == 2));
      lo = min(lo, c); hi = max(hi, c); mittel += c; n += 1.0;
    }
    if (!gueltig) { return vec4f(mittel / max(n, 1.0), 1.0); }
    // Stillstand (von der CPU erkannt, weil die Rückprojektion in 32 Bit dafür zu ungenau ist): Verlauf unverändert = exakt wie voll gerechnet
    if (U[0].ring.w > 0.5) { return vec4f(textureLoad(verlauf, p, 0).rgb, 1.0); }
    return vec4f(clamp(catmull(verlauf, m.xy), lo, hi), 1.0);
  }
  // TAA / zeitliches Hochskalieren: Farbbereich der 3×3-Nachbarschaft als Mittel ± 1σ in YCoCg („variance clipping“, Salvi 2016)
  let ein = U[0].s.xy;
  let jit = U[0].j.xy;
  var mitte = vec2i(pos.xy);
  if (art == 1) { mitte = vec2i(round(uv * ein - 0.5 - jit)); }
  var m1 = vec3f(0.0); var m2 = vec3f(0.0); var summe = vec3f(0.0); var gew = 0.0; var beta = 0.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
    let k = mitte + vec2i(x, y);
    let c = lade(neu, k); let q = yc(c); m1 += q; m2 += q * q;
    if (art == 1) {   // Survey Gl. 7–10: Gewicht nach Abstand der verschobenen Quell-Probe zum Zielpixel (Zelt, 1 Zielpixel breit)
      let o = pos.xy - (vec2f(k) + 0.5 + jit) / ein * U[0].s.zw;
      let w = max(0.0, 1.0 - abs(o.x)) * max(0.0, 1.0 - abs(o.y));
      summe += c * w; gew += w; beta = max(beta, w);
    }
  } }
  let mu = m1 / 9.0; let sigma = sqrt(max(m2 / 9.0 - mu * mu, vec3f(0.0)));
  var jetzt: vec3f;
  if (art == 1) { if (gew > 0.0) { jetzt = summe / gew; } else { jetzt = textureSampleLevel(neu, glatt, uv - jit / ein, 0.0).rgb; } }
  else { jetzt = lade(neu, mitte); beta = 1.0; }
  if (!gueltig) {
    if (art == 1) { return vec4f(textureSampleLevel(neu, glatt, uv - jit / ein, 0.0).rgb, 1.0); }
    return vec4f(jetzt, 1.0);
  }
  var bezug = jetzt; if (art == 1 && gew <= 0.0) { bezug = rgb(mu); }
  var alt = rgb(kappen(yc(catmull(verlauf, m.xy)), yc(bezug), mu - sigma, mu + sigma));
  // Freier Himmel bei ruhender Kamera: nichts kann etwas verdecken, also nicht kappen – sonst verblassen Sterne (ein Pixel groß)
  if (m.z > 1.5 && length((m.xy - uv) * U[0].s.zw) < 0.05) { alt = textureLoad(verlauf, vec2i(pos.xy), 0).rgb; }
  return vec4f(mix(alt, jetzt, U[0].g.z * beta), 1.0);   // Survey Gl. 2 und 9
}
`;
const VERSCHIEBEN = BEWEGUNG + /* wgsl */
`
@group(0) @binding(3) var bildA: texture_2d<f32>;
@group(0) @binding(4) var bildB: texture_2d<f32>;
@fragment fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / U[1].s.zw; let ndc = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  let alpha = U[1].g.z;
  let mb = bewegung(1u, ndc);
  var wb = alpha * min(mb.z, 1.0); var wa = 0.0; var a = vec3f(0.0);
  if (alpha < 1.0) { let ma = bewegung(0u, ndc); wa = (1.0 - alpha) * min(ma.z, 1.0); if (wa > 0.0) { a = catmull(bildA, ma.xy); } }
  if (wa + wb <= 0.0) { return vec4f(catmull(bildB, select(uv, mb.xy, mb.z > 0.5)), 1.0); }
  var b = vec3f(0.0); if (wb > 0.0) { b = catmull(bildB, mb.xy); }
  return vec4f((a * wa + b * wb) / (wa + wb), 1.0);
}
`;
function wahl(S2) {
  const flach = !S2.map;
  const zeitlich = !flach ? "off" : S2.fxUp === "taau" ? "taau" : S2.fxAA === "taa" ? "taa" : "off";
  const msaa = S2.fxAA === "msaa" && zeitlich === "off";
  const muster = flach && zeitlich === "off" && !msaa ? S2.fxPattern : "off";
  const fovea = S2.fxFovea && flach && zeitlich === "off" && muster === "off" && !msaa;
  const gen2 = flach ? S2.fxGen : "off";
  const himmel = S2.fxSkyCache && flach && zeitlich === "off" && muster === "off" && !fovea && (S2.nebula > 0 || S2.stars > 0);
  const rausch = S2.fxDitherSteps && zeitlich !== "off" && (S2.arghOn || S2.pomOn);
  const zwischen = S2.fxSimInterp && flach;
  return { zeitlich, msaa, muster, fovea, gen: gen2, himmel, rausch, zwischen };
}
function grafikNoetig(S2) {
  return S2.fxUp !== "off" || S2.fxAA !== "off" || S2.fxSharpOn || S2.fxDither || S2.fxPattern !== "off" || S2.fxGen !== "off" || S2.fxFovea || S2.fxSkyCache || S2.fxSimInterp || S2.fxBundle;
}
function zusatz(a) {
  if (!grafikNoetig(a.S)) return void 0;
  const w = wahl(a.S);
  const fein = w.zeitlich !== "off" || w.muster !== "off" || w.gen !== "off" || a.S.fxDither;
  return { zwischen: w.zwischen, muster: w.muster, rausch: w.rausch, himmel: w.himmel, format: fein ? "rgba16float" : a.format, proben: w.msaa ? 4 : 1 };
}
function grafikAus(a) {
  const g = a.gfx;
  if (!g) return;
  g.kette.zerstoeren();
  for (const b of g.ubuf.values()) b.destroy();
  a.gfx = null;
}
const neu = (a) => ({ kette: new Kette(a.device), ubuf: /* @__PURE__ */ new Map(), pipes: /* @__PURE__ */ new Map(), bundles: /* @__PURE__ */ new Map(), bild: 0, zyklus: 0, echtJe: 1, verlauf: 0, verlaufOk: "", vorher: null, erzeugt: [], erzeugtIdx: 0, himmelKey: "" });
function halton(i, basis) {
  let f = 1, r = 0;
  for (let n = i; n > 0; n = Math.floor(n / basis)) {
    f /= basis;
    r += f * (n % basis);
  }
  return r;
}
function block(d, o, jetzt, alt, g, j, ring, s) {
  d.set(jetzt.inv, o);
  d.set(invert(alt.inv), o + 16);
  d.set([...jetzt.auge, 1, ...alt.auge, 1], o + 32);
  d.set(jetzt.zeilen.flatMap((z) => [...z, 0]), o + 40);
  d.set(alt.zeilen.flatMap((z) => [...z, 0]), o + 52);
  d.set([...g, ...j, ...ring, ...s], o + 64);
}
function zeitDurchgang(a, g, enc, name, daten, wind, t1, t2, ziel) {
  let pipe = g.pipes.get(name);
  if (!pipe) {
    const module = a.module(name, name === "aufloesen" ? AUFLOESEN : VERSCHIEBEN);
    pipe = a.device.createRenderPipeline({ layout: "auto", vertex: { module, entryPoint: "vs" }, fragment: { module, entryPoint: "fs", targets: [{ format: "rgba16float" }] } });
    g.pipes.set(name, pipe);
  }
  let u = g.ubuf.get(name);
  if (!u) {
    u = a.device.createBuffer({ size: M_FLOATS * 8, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    g.ubuf.set(name, u);
  }
  a.device.queue.writeBuffer(u, 0, daten);
  const bg = a.device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [
    { binding: 0, resource: { buffer: u } },
    { binding: 1, resource: a.sampler },
    { binding: 2, resource: wind.cube },
    { binding: 3, resource: t1 },
    { binding: 4, resource: t2 }
  ] });
  const p = enc.beginRenderPass({ colorAttachments: [{ view: ziel, loadOp: "clear", storeOp: "store" }] });
  p.setPipeline(pipe);
  p.setBindGroup(0, bg);
  p.draw(3);
  p.end();
}
function szene(a, g, enc, z, bild, ziel, msaa, himmel, ausschnitt) {
  const hell = helligkeit(a, enc, bild.dye);
  const teile = [a.renderPipe, hell, bild.dye.tex, bild.flow.tex, bild.prs.tex, a.aux.tex, ...himmel ? [himmel] : []];
  const bindung = () => bildBindung(a, bild, hell, himmel);
  const rp = enc.beginRenderPass({
    colorAttachments: [{ view: msaa ?? ziel, ...msaa ? { resolveTarget: ziel } : {}, loadOp: "clear", storeOp: msaa ? "discard" : "store", clearValue: [0, 0, 0, a.S.transparent ? 0 : 1] }]
  });
  if (ausschnitt) rp.setScissorRect(ausschnitt[0], ausschnitt[1], ausschnitt[2], ausschnitt[3]);
  if (a.S.fxBundle) {
    const key = [...teile.map(nummer), z.format, z.proben].join(" ");
    let b = g.bundles.get(key);
    if (!b) {
      const be = a.device.createRenderBundleEncoder({ colorFormats: [z.format], sampleCount: z.proben });
      be.setPipeline(a.renderPipe);
      be.setBindGroup(0, bindung());
      be.draw(3);
      b = be.finish();
      if (g.bundles.size > 32) g.bundles.clear();
      g.bundles.set(key, b);
    }
    rp.executeBundles([b]);
  } else {
    rp.setPipeline(a.renderPipe);
    rp.setBindGroup(0, bindung());
    rp.draw(3);
  }
  rp.end();
}
function himmelCache(a, g, enc, w, h) {
  const pipe = a.himmelPipe;
  if (!pipe) return null;
  const t2 = g.kette.holen("himmel", w, h);
  const d = a.renderData;
  const key = [w, h, ...d.subarray(0, 20), d[16 + 4 * 11 + 1], d[16 + 4 * 11 + 2], d[16 + 4 * 11 + 3], d[16 + 4 * 12], a.sky.stand, a.renderKey].join(",");
  if (t2.neu || key !== g.himmelKey) {
    g.himmelKey = key;
    const bg = a.device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: a.renderBuf } }, { binding: 1, resource: a.sampler }, { binding: 6, resource: a.sky.view }] });
    const p = enc.beginRenderPass({ colorAttachments: [{ view: t2.v, loadOp: "clear", storeOp: "store" }] });
    p.setPipeline(pipe);
    p.setBindGroup(0, bg);
    p.draw(3);
    p.end();
  }
  return t2.v;
}
function zeichneGrafik(a, flowSrc) {
  const g = a.gfx ??= neu(a);
  const z = zusatz(a), w = wahl(a.S), S2 = a.S, K = g.kette;
  const W = a.W, H = a.H;
  const rs = S2.fxDynIntern && S2.autoQuality ? a.renderScale : 1;
  const mass = S2.fxUp !== "off" ? S2.fxScale * rs : 1;
  const iw = Math.max(16, Math.round(W * mass)), ih = Math.max(16, Math.round(H * mass));
  const gw = Math.max(16, Math.round(iw * S2.fxFoveaScale)), gh = Math.max(16, Math.round(ih * S2.fxFoveaScale));
  const rw = w.muster === "checker" ? Math.ceil(iw / 2) : iw, rh = w.muster === "lines" ? Math.ceil(ih / 2) : ih;
  const sw = w.zeitlich === "taau" ? W : iw, sh = w.zeitlich === "taau" ? H : ih;
  const o = { up: S2.fxUp, aa: w.zeitlich === "off" ? S2.fxAA : "off", scharf: S2.fxSharpOn, staerke: S2.fxSharp, dither: S2.fxDither, f16: S2.fxF16 };
  const direkt = w.zeitlich === "off" && w.muster === "off" && w.gen === "off" && !w.fovea && !Kette.noetig(o, iw, ih, W, H) && z.format === a.format;
  const n = Math.max(2, Math.min(4, Math.round(S2.fxGenN)));
  const lage = w.gen === "off" ? 0 : g.zyklus % n;
  const echt = lage === 0 || !g.erzeugt.length || g.erzeugt[g.erzeugt.length - 1].breite !== sw;
  g.zyklus++;
  g.echtJe = w.gen === "off" ? 1 : n;
  const dt = a.dtStep(), rate = drehrate(a);
  const frac = Math.min(1, Math.max(0, a.stepAcc));
  const nach = laeuft(a) ? 1 : 0;
  const contT = a.time + frac * dt, contSpin = a.spin + frac * dt * rate;
  const tau = w.zwischen ? (frac + nach) * dt : 0;
  const tZeig = w.zwischen ? contT : a.time - nach * dt;
  const dSpin = w.zwischen ? frac * dt * rate : -nach * dt * rate;
  const enc = a.device.createCommandEncoder();
  a.sky.tick(enc);
  const bild = gezeigt(a, flowSrc);
  const ring = a.preset.rings;
  const ringWerte = [ring ? ring.inner : 0, ring ? ring.outer : 0, ring ? ring.opacity : 0, 0];
  const c = 1 - a.preset.oblateness;
  let quelle = null;
  if (echt) {
    const phase = g.bild & 1;
    const j = g.bild % 8 + 1;
    const jitter = w.zeitlich !== "off" ? [halton(j, 2) - 0.5, halton(j, 3) - 0.5] : null;
    const muster = w.muster === "off" ? 0 : 2 / (w.muster === "checker" ? iw : ih) * (phase ? -1 : 1);
    const lauf = { pixH: w.zeitlich === "taau" ? H : ih, ziel: [rw, rh], jitter, bildNr: g.bild, tau, muster, dSpin, pose: null };
    g.bild++;
    a.lauf = lauf;
    if (w.fovea) {
      lauf.pixH = gh;
      writeRender(a);
      const e2 = a.device.createCommandEncoder();
      szene(a, g, e2, z, bild, K.holen("fovea-grob", gw, gh, z.format).v, null, null);
      a.device.queue.submit([e2.finish()]);
      lauf.pixH = ih;
    }
    writeRender(a);
    const himmel = w.himmel ? himmelCache(a, g, enc, rw, rh) : null;
    const roh = direkt ? null : K.holen("szene", rw, rh, z.format);
    const msaa = w.msaa ? K.holen("msaa", rw, rh, z.format, 4).v : null;
    if (w.fovea) {
      const r = Math.min(1, S2.fxFoveaRadius);
      const R = Math.ceil(r * ih / 2);
      const x0 = Math.max(0, Math.floor(iw / 2) - R), y0 = Math.max(0, Math.floor(ih / 2) - R);
      const scharf = K.holen("fovea-fein", iw, ih, z.format);
      szene(a, g, enc, z, bild, scharf.v, msaa, himmel, [x0, y0, Math.min(iw - x0, 2 * R + 1), Math.min(ih - y0, 2 * R + 1)]);
      const grob = K.holen("fovea-grob", gw, gh, z.format);
      K.stufe(enc, "fovea", scharf.v, roh.v, z.format, [iw, ih, iw, ih], [0, 0.08, r, 0], grob.v);
    } else szene(a, g, enc, z, bild, roh ? roh.v : a.targetView(), msaa, himmel, direkt ? a.ansicht?.ausschnitt : void 0);
    quelle = roh;
    const pose = { ...lauf.pose, t: tZeig, contT, contSpin, breite: sw };
    a.lauf = null;
    if (w.zeitlich !== "off" || w.muster !== "off") {
      const art = w.zeitlich === "taa" ? 0 : w.zeitlich === "taau" ? 1 : w.muster === "checker" ? 2 : 3;
      const h0 = K.holen("verlauf0", sw, sh), h1 = K.holen("verlauf1", sw, sh);
      const ok = [art, sw, sh, rw, rh, a.preset.name, a.S.seed, a.runSeed].join(" ");
      const gueltig = !h0.neu && !h1.neu && ok === g.verlaufOk && !!g.vorher && pose.t >= g.vorher.t;
      g.verlaufOk = ok;
      const [alt, ziel] = g.verlauf ? [h1, h0] : [h0, h1];
      g.verlauf = 1 - g.verlauf;
      const vorher = gueltig ? g.vorher : pose;
      const d = new Float32Array(M_FLOATS * 2);
      const still = pose.t === vorher.t && pose.inv.every((x, i) => x === vorher.inv[i]) && pose.zeilen.join() === vorher.zeilen.join();
      block(d, 0, pose, vorher, [c, pose.t - vorher.t, S2.fxAlpha, art], [jitter ? jitter[0] : 0, jitter ? jitter[1] : 0, phase, gueltig ? 1 : 0], [ringWerte[0], ringWerte[1], ringWerte[2], still ? 1 : 0], [rw, rh, sw, sh]);
      zeitDurchgang(a, g, enc, "aufloesen", d, bild.flow, quelle.v, alt.v, ziel.v);
      quelle = ziel;
    }
    g.vorher = pose;
    if (w.gen !== "off") {
      if (g.erzeugt.length && g.erzeugt[g.erzeugt.length - 1].breite !== sw) g.erzeugt = [];
      g.erzeugtIdx = 1 - g.erzeugtIdx;
      const kopie = K.holen(`erzeugt${g.erzeugtIdx}`, sw, sh);
      enc.copyTextureToTexture({ texture: quelle.t }, { texture: kopie.t }, [sw, sh, 1]);
      g.erzeugt.push(pose);
      if (g.erzeugt.length > 2) g.erzeugt.shift();
    }
  }
  if (w.gen !== "off") {
    const neuP = g.erzeugt[g.erzeugt.length - 1], altP = g.erzeugt[0];
    const inter = w.gen === "inter" && g.erzeugt.length > 1;
    const alpha = inter ? lage / n : 1;
    const zielT = inter ? altP.contT + alpha * (neuP.contT - altP.contT) : contT;
    const zielSpin = inter ? altP.contSpin + alpha * (neuP.contSpin - altP.contSpin) : contSpin;
    const ziel = kameraPose(a, zielSpin);
    const idxNeu = g.erzeugtIdx, idxAlt = g.erzeugt.length > 1 ? 1 - g.erzeugtIdx : g.erzeugtIdx;
    const tNeu = K.holen(`erzeugt${idxNeu}`, sw, sh), tAlt = K.holen(`erzeugt${idxAlt}`, sw, sh);
    const aus = K.holen("verschoben", sw, sh);
    const d = new Float32Array(M_FLOATS * 2);
    block(d, 0, ziel, altP, [c, zielT - altP.t, 0, 0], [0, 0, 0, 1], ringWerte, [sw, sh, sw, sh]);
    block(d, M_FLOATS, ziel, neuP, [c, zielT - neuP.t, alpha, 0], [0, 0, 0, 1], ringWerte, [sw, sh, sw, sh]);
    zeitDurchgang(a, g, enc, "verschieben", d, bild.flow, tAlt.v, tNeu.v, aus.v);
    quelle = aus;
  }
  if (!direkt) K.zeichne(enc, quelle.v, sw, sh, a.targetView(), a.format, W, H, o);
  a.device.queue.submit([enc.finish()]);
  if (echt) K.aufraeumen();
}
let ruheSig = "", ruheZahl = 0;
function ruht(a) {
  if (!a.S.paused || a.warm > 0 || !a.sky.fertig || a.grab || a.needsInit || a.needsDye) {
    ruheZahl = 0;
    return false;
  }
  const sig = JSON.stringify([a.S, a.cam, a.spin, a.time, a.frame, a.W, a.H, a.preset, a.storms.length, a.renderKey]);
  if (sig !== ruheSig) {
    ruheSig = sig;
    ruheZahl = 0;
    return false;
  }
  return ++ruheZahl > (wahl(a.S).zeitlich !== "off" ? 64 : 8);
}
function abschnittGrafik(p, k) {
  const { app, fx, f2, n, lim } = k;
  const aus = ["off", t("Aus", "Off")];
  const neben = !app.kopflos;
  p.section(
    t("Grafik: Auflösung und Bildrate", "Graphics: resolution and frame rate"),
    t(
      "Wie viele Pixel und Bilder je Sekunde gerechnet werden. Neue Verfahren stehen auf Aus = Bild wie ohne sie. NVIDIA DLSS/DLAA, Intel XeSS, Apple MetalFX und AMD FSR 2/3 selbst gibt es im Browser nicht.",
      "How many pixels and frames per second are rendered. New methods default to off = image as without them. NVIDIA DLSS/DLAA, Intel XeSS, Apple MetalFX and AMD FSR 2/3 themselves are not available in the browser."
    ),
    true
  ).select(
    "quality",
    t("Gerät (Startwerte)", "Device (start values)"),
    [
      ["phone", t("Smartphone", "Smartphone")],
      ["standard", t("Laptop / integrierte GPU", "Laptop / integrated GPU")],
      ["high", t("Desktop-GPU", "Desktop GPU")],
      ["ultra", t("High-End-GPU (z. B. RTX 4080/5080)", "High-end GPU (e.g. RTX 4080/5080)")],
      ["welt", t("Welt (eingebettet, klein)", "World (embedded, small)")],
      ["phone04", t("Smartphone (alte Werte v0.4)", "Smartphone (old v0.4 values)")],
      ["high04", t("Desktop-GPU (alte Werte v0.4)", "Desktop GPU (old v0.4 values)")],
      ["ultra04", t("High-End-GPU (alte Werte v0.4)", "High-end GPU (old v0.4 values)")]
    ],
    t(
      "Setzt Startwerte für Gitter, Farbauflösung, Partikelzahl und Render-Auflösung. Die Regler selbst gehen immer bis zum Maximum (32 Mio. Partikel, 2048² Farbe, 384² Gitter), egal welches Gerät gewählt ist.",
      "Sets starting values for grid, colour resolution, particle count and render resolution. The controls always go to the maximum (32 M particles, 2048² colour, 384² grid), whatever device is chosen."
    )
  ).range(
    "pixelDensity",
    t("Render-Auflösung", "Render resolution"),
    0.5,
    4,
    0.05,
    t(
      "Pixel pro Bildschirmpunkt. 1 = Bildschirmauflösung, 2–3 = Supersampling: deutlich schärfere Kanten und Filamente, kostet quadratisch mehr GPU. Für eine RTX 4080/5080 ruhig 2 bis 3.",
      "Pixels per screen point. 1 = screen resolution, 2–3 = supersampling: much sharper edges and filaments, costs quadratically more GPU. On an RTX 4080/5080 use 2 to 3."
    ),
    (v) => `${v.toFixed(2)}×`
  ).toggle(
    "autoQuality",
    t("60 fps halten", "Hold 60 fps"),
    t(
      "Misst beim Start, wie schnell deine Grafikkarte einen Simulationsschritt rechnet. Ist er zu langsam, wird zuerst die Farbpflege verteilt (Sim: Farbpflege seltener → jeden 8. Schritt), danach die Simulations-Auflösung gesenkt. Danach passt sich die Render-Auflösung laufend an, damit die Bildrate über 58 fps bleibt.",
      "Measures at start how fast your GPU computes a simulation step. If too slow, colour upkeep is spread first (Sim: colour upkeep less often → every 8th step), then the simulation resolution is lowered. Afterwards the render resolution adapts continuously to keep the frame rate above 58 fps."
    )
  );
  if (neben) {
    deckelRegler(p).select(
      "fxTarget",
      t("Bildrate: Ziel der Automatik", "Frame rate: automation target"),
      [["60", "60 fps"], ["90", "90 fps"], ["120", "120 fps"], ["144", "144 fps"], ["240", "240 fps"]],
      t("Ziel von „60 fps halten“ (gleicher Abschnitt): darunter wird die Render-Auflösung verkleinert. 60 = wie bisher.", "Target of “Hold 60 fps” (same section): below it the render resolution shrinks. 60 = as before.")
    ).toggle("fxDynIntern", t("Bildrate: Automatik nur intern", "Frame rate: automate internal scale only"), t("Die Automatik verkleinert nicht die Leinwand (Browser skaliert), sondern die interne Renderskala; hochgerechnet wird mit dem gewählten Verfahren.", "The automation shrinks the internal render scale instead of the canvas; upscaling uses the chosen method.")).toggle("fxIdle", t("Bildrate: bei Stillstand nicht zeichnen", "Frame rate: do not redraw when still"), t("Pause und nichts ändert sich: das Bild bleibt stehen, ohne neu gerechnet zu werden. Fenster ohne Fokus: höchstens 10 fps. Verdeckte Tabs hält der Browser ohnehin an.", "Paused and nothing changes: the image stays without being redrawn. Unfocused window: at most 10 fps. Hidden tabs are paused by the browser anyway.")).select(
      "fxGen",
      t("Bildrate: Zwischenbilder", "Frame rate: generated frames"),
      [aus, ["extra", t("Extrapolation (ohne Verzögerung)", "Extrapolation (no added delay)")], ["inter", t("Interpolation (+1 echtes Bild Verzögerung)", "Interpolation (+1 real frame delay)")]],
      t("Rechnet nur jedes 2.–4. Bild voll; dazwischen wird das letzte echte Bild mit Drehung, Kamera und Wind verschoben. Die Anzeige bleibt beim Bildschirmtakt, die Grafikkarte rechnet weniger. Extrapolation sagt voraus (Fehler am Rand), Interpolation mischt zwei echte Bilder und hinkt um ein echtes Bild nach.", "Renders only every 2nd–4th frame fully; in between the last real frame is warped by spin, camera and wind. Display rate stays, the GPU works less. Extrapolation predicts (errors at the limb), interpolation blends two real frames and lags by one real frame.")
    ).select(
      "fxGenN",
      t("Bildrate: Zwischenbilder-Verhältnis", "Frame rate: generation ratio"),
      [["2", t("jedes 2. Bild echt", "every 2nd frame real")], ["3", t("jedes 3. Bild echt", "every 3rd frame real")], ["4", t("jedes 4. Bild echt", "every 4th frame real")]],
      t("Wie viele angezeigte Bilder auf ein echt gerechnetes kommen.", "How many displayed frames per really rendered one.")
    ).select(
      "fxPattern",
      t("Bildrate: halbe Pixel je Bild", "Frame rate: half the pixels per frame"),
      [aus, ["checker", t("Schachbrett", "Checkerboard")], ["lines", t("Zeilensprung", "Interlaced")]],
      t("Rechnet je Bild nur jedes zweite Pixel (Schachbrett oder Zeilen), abwechselnd. Der Rest kommt rückprojiziert aus dem vorigen Bild. Steht alles still, ist das Ergebnis wie voll gerechnet; in Bewegung leichtes Flimmern an feinen Kanten.", "Shades every second pixel per frame (checkerboard or lines), alternating. The rest is reprojected from the previous frame. Static images match full rendering; in motion fine edges may shimmer.")
    ).toggle("fxFovea", t("Fovea: scharfe Bildmitte", "Fovea: sharp centre"), t("Festes „Foveated Rendering“ ohne Blickverfolgung: die Mitte wird voll gerechnet, der Rand gröber. Lohnt nur, wenn der Planet größer als der scharfe Kreis ist; sonst kostet es eher.", "Fixed foveated rendering without eye tracking: full resolution in the centre, coarser outside. Only pays off when the planet is larger than the sharp circle; otherwise it costs.")).range("fxFoveaRadius", t("Fovea: Radius", "Fovea: radius"), 0.2, 1, 0.05, t("Radius der scharfen Mitte in halben Bildhöhen.", "Radius of the sharp centre in half image heights."), f2).range("fxFoveaScale", t("Fovea: Rand-Auflösung", "Fovea: outer resolution"), 0.25, 0.9, 0.05, t("Renderskala außerhalb des scharfen Kreises.", "Render scale outside the sharp circle."), (v) => `${Math.round(v * 100)} %`);
    p.section(
      t("Grafik: Kantenglättung und Hochskalieren", "Graphics: anti-aliasing and upscaling"),
      t("Glättung, Schärfen und Hochrechnen des fertigen Bildes. Was sich nicht verträgt, blendet sich aus.", "Smoothing, sharpening and upscaling of the finished image. Options that conflict hide each other."),
      false
    );
    ketteRegler(p, {
      deckel: false,
      up: [["taau", t("Zeitlich (TAAU, ohne KI)", "Temporal (TAAU, no AI)")]],
      aa: [["msaa", t("MSAA 4× (hier ohne Wirkung)", "MSAA 4× (no effect here)")], ["taa", t("Zeitlich (TAA, ohne KI)", "Temporal (TAA, no AI)")]],
      dither: true
    }).toggle("fxF16", t("Hochskalieren: shader-f16", "Upscaling: shader-f16"), t("Rechnet den kantenadaptiven Filter mit 16-Bit-Gleitkomma. Auf einer RTX 5080 kein Gewinn (eher minimal langsamer); auf Handys nicht gemessen.", "Runs the edge-adaptive filter in 16-bit floats. No gain on an RTX 5080 (marginally slower); not measured on phones.")).range(
      "fxAlpha",
      t("Zeitlich: Anteil des neuen Bildes", "Temporal: new frame share"),
      0.02,
      0.5,
      0.01,
      t("Mit TAA/TAAU: wie viel das neue Bild zum gesammelten beiträgt. Klein = glatter und ruhiger, aber träger (Schlieren); groß = frischer, aber unruhiger.", "TAA/TAAU: how much each new frame adds to the history. Small = smoother but laggier (smearing); large = fresher but noisier.") + fx(t("Bild = mix(Verlauf (rückprojiziert, auf μ ± σ gekappt), neu, α)", "image = mix(history (reprojected, clipped to μ ± σ), new, α)")),
      f2
    ).toggle(
      "fxDitherSteps",
      t("Zeitlich: halbe Strahlschritte (Argh, Parallaxe)", "Temporal: half ray steps (Argh, parallax)"),
      t("Argh-Volumen und Parallaxe laufen mit halb so vielen Schritten und wechselndem Versatz; die zeitliche Glättung mittelt das Rauschen. Spürbar schneller beim Argh-Volumen. Im Stillstand glatt, in Bewegung beim Argh-Volumen ein sichtbares Punkt-Korn.", "Argh volume and parallax use half the steps with a changing offset; temporal AA averages the noise. Noticeably faster for the Argh volume. Smooth when still, visible dot grain on the Argh volume in motion.")
    );
  }
  p.section(
    t("Grafik: Simulation (Rechenaufwand)", "Graphics: simulation (compute cost)"),
    t("Auflösung und Takt der Strömungsrechnung. Feiner kostet Rechenleistung; die „Sim:“-Verfahren sparen sie, ändern aber teils das Aussehen.", "Resolution and rate of the flow computation. Finer costs GPU time; the “Sim:” methods save it but partly change the look."),
    false
  ).range(
    "dyeRes",
    t("Farbauflösung", "Colour resolution"),
    128,
    lim.dyeRes,
    64,
    t("Auflösung der Wolkentextur je Würfelfläche. Bestimmt die Schärfe beim Heranzoomen. Kosten wachsen mit N².", "Cloud texture resolution per cube face. Sets sharpness when zooming in. Cost grows with N²."),
    (v) => `${v}²`
  ).range(
    "velRes",
    t("Gitter je Würfelfläche", "Grid per cube face"),
    32,
    lim.velRes,
    16,
    t("Auflösung des Windgitters: 6 × N × N Zellen auf der Kugel. Kosten wachsen mit N².", "Wind grid resolution: 6 × N × N cells on the sphere. Cost grows with N²."),
    (v) => `${v}²`
  ).range(
    "curlRes",
    t("Feinheit Strömungsfeld", "Flow field resolution"),
    64,
    lim.curlRes,
    64,
    t(
      "Auflösung des Strömungsfelds je Würfelfläche. Gaseous Giganticus nutzt 2048. Feiner = feinere Filamente.",
      "Flow field resolution per cube face. Gaseous Giganticus uses 2048. Finer = finer filaments."
    ),
    (v) => `${v}²`
  ).range(
    "particles",
    t("Partikel-Anzahl", "Particle count"),
    16384,
    lim.particles,
    16384,
    t(
      "Anzahl der Partikel. jasper-r: 4 Mio. bei 80 fps. Handys schaffen etwa 0,25 bis 1 Mio., eine RTX 5080 deutlich über 16 Mio. Obergrenze je nach „Gerät“.",
      "Number of particles. jasper-r: 4 M at 80 fps. Phones manage about 0.25 to 1 M, an RTX 5080 well over 16 M. Upper limit depends on “Device”."
    ),
    n
  ).range(
    "iterations",
    t("Druck-Iterationen", "Pressure iterations"),
    2,
    200,
    1,
    t(
      "Jacobi-Schritte für die Druckgleichung. Mehr = sauberer divergenzfrei, aber teurer. Der wichtigste Leistungsregler.",
      "Jacobi steps for the pressure equation. More = closer to divergence-free, but slower. The most important performance control."
    ) + fx("∇²p = ∇·u,  u ← u − ∇p")
  ).toggle(
    "bfecc",
    t("BFECC-Advektion", "BFECC advection"),
    t(
      "Fehlerkorrektur beim Mitführen: vor, zurück, halben Fehler abziehen. Schärfere Wirbel und Kanten.",
      "Error correction during transport: back, forth, subtract half the error. Sharper vortices and edges."
    ) + fx("x̃ = x − ½(back(forth(x)) − x)")
  ).select(
    "fxSimRate",
    t("Sim: Rechentakt", "Sim: step rate"),
    [["60", t("Aus (60 Schritte/s)", "Off (60 steps/s)")], ["30", "30/s"], ["20", "20/s"]],
    t("Rechnet die Strömung seltener mit größerem Zeitschritt: gleiches Tempo, 2–3× weniger Rechenzeit der Simulation. ACHTUNG, das Aussehen ändert sich sichtbar: Die Farbe wird seltener neu abgetastet und verschmiert weniger, nach einiger Zeit entstehen deutlich mehr feine Wirbel. Ohne „Zwischenwerte schätzen“ ruckelt die Bewegung.", "Computes the flow less often with a larger time step: same speed, 2–3× less simulation time. NOTE the look changes visibly: the colour is resampled less often and smears less, so after a while there are clearly more small vortices. Without in-between values the motion stutters.")
  ).toggle("fxSimInterp", t("Sim: Zwischenwerte schätzen", "Sim: estimate in-between values"), t("Zwischen zwei Rechenschritten wird die Wolkenfarbe beim Zeichnen ein Stück entlang des Winds verschoben, die Drehung läuft stetig. Flüssige Bewegung auch bei hoher Bildrate oder niedrigem Rechentakt.", "Between two steps the cloud colour is shifted along the wind while drawing, and the spin runs continuously. Smooth motion at high frame rates or low step rates.") + fx("c(q, t+τ) ≈ c(q − v(q)·τ, t)")).toggle("fxSimSplit", t("Sim: Schritt auf Bilder verteilen", "Sim: spread step over frames"), t("Statt alle paar Bilder einen ganzen Schritt zu rechnen, wird er in Portionen über die Bilder dazwischen verteilt. Weniger Ruckler (kürzestes längstes Bild), gleiche Summe; die Anzeige hinkt um bis zu einen Schritt nach.", "Instead of one whole step every few frames, spreads it in portions over the frames in between. Smoother frame times, same total; display lags by up to one step.")).select(
    "fxCare",
    t("Sim: Farbpflege seltener", "Sim: colour upkeep less often"),
    [["1", t("Aus (jeden Schritt)", "Off (every step)")], ["2", t("jeden 2. Schritt", "every 2nd step")], ["4", t("jeden 4. Schritt", "every 4th step")], ["8", t("jeden 8. Schritt", "every 8th step")]],
    t("Bandrückstellung, Sturmfarbe und Konvektion wirken langsam, kosten aber den größten Teil des Farbschritts. Hier nur jeden n-ten Schritt, dafür n-mal so stark.", "Band relaxation, storm colour and convection act slowly but dominate the dye step. Applied every n-th step, n times as strong.") + fx("1 − e^(−r·n·Δt)")
  );
  p.section(
    t("Grafik: Zwischenspeicher", "Graphics: caches"),
    t("Bereits Gerechnetes wiederverwenden. Ändert das Bild nicht.", "Reuse what is already computed. Does not change the image."),
    false
  ).toggle("fxBind", t("Cache: Bindungsgruppen (CPU)", "Cache: bind groups (CPU)"), t("Merkt sich die Bindungsgruppen der Rechenschritte, statt je Schritt rund 35 neu anzulegen. Spart nur Prozessorzeit.", "Keeps the compute bind groups instead of creating about 35 per step. Saves CPU time only."));
  if (neben) p.toggle("fxSkyCache", t("Cache: Himmel zwischenspeichern", "Cache: sky"), t("Milchstraße und Sterne stehen fest: sie werden nur neu gerechnet, wenn sich Blick, Größe oder Helligkeit ändern. Bild gleich bis auf 1/255; lohnt vor allem bei sehr hoher Auflösung.", "Milky Way and stars are fixed: recomputed only when view, size or brightness change. Same image within 1/255; mainly worthwhile at very high resolution.")).toggle("fxBundle", t("Cache: Render-Bundle (CPU)", "Cache: render bundle (CPU)"), t("Zeichnet die Befehle des Planeten einmal auf und spielt sie wieder ab. Bei nur einem Zeichenbefehl je Bild praktisch ohne Wirkung.", "Records the planet’s draw commands once and replays them. With a single draw per frame it has practically no effect."));
  return p;
}
function grafikSichtbar(app) {
  const S2 = app.S, p = app.panel, w = wahl(S2);
  ketteSichtbar(p, S2);
  p.visible("fxAA", S2.fxUp !== "taau");
  p.visible("fxF16", S2.fxUp === "edge" && app.device.features.has("shader-f16"));
  p.visible("fxAlpha", w.zeitlich !== "off");
  p.visible("fxDitherSteps", w.zeitlich !== "off" && (S2.arghOn || S2.pomOn));
  const halb = w.zeitlich === "off" && !w.msaa && !S2.map;
  p.visible("fxPattern", halb && !w.fovea);
  p.visible("fxFovea", halb && w.muster === "off");
  p.visible("fxFoveaRadius", w.fovea);
  p.visible("fxFoveaScale", w.fovea);
  p.visible("fxGen", !S2.map);
  p.visible("fxGenN", w.gen !== "off");
  p.visible("fxSkyCache", halb && w.muster === "off" && !w.fovea && (S2.nebula > 0 || S2.stars > 0));
  p.visible("fxTarget", S2.autoQuality);
  p.visible("fxDynIntern", S2.autoQuality && S2.fxUp !== "off");
  p.visible("fxSimInterp", !S2.map);
}
function labelOf(_app, row2) {
  return (row2.querySelector("label")?.textContent ?? "").trim().toLocaleLowerCase();
}
function short(_app, hint) {
  const plain = hint.replace(/<code[\s\S]*?<\/code>/g, "").replace(/<[^>]+>/g, "");
  const m = plain.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : plain).trim();
}
function showTip(app, anchor, text) {
  const r = anchor.getBoundingClientRect();
  app.tip.textContent = text;
  app.tip.hidden = false;
  const w = app.tip.offsetWidth;
  let x = r.left - w - 10, y = r.top;
  if (x < 8) {
    x = Math.max(8, r.left);
    y = r.top - app.tip.offsetHeight - 6;
  }
  app.tip.style.left = `${x}px`;
  app.tip.style.top = `${Math.max(8, y)}px`;
}
function hideTip(app) {
  app.tip.hidden = true;
}
function openDetail(app, title, html) {
  app.detail.innerHTML = `<button type="button" class="detail-close" aria-label="${t("Schließen", "Close")}">✕</button><h3>${title}</h3><div>${html}</div>`;
  app.detail.hidden = false;
  app.detail.querySelector(".detail-close").addEventListener("click", () => {
    app.detail.hidden = true;
  });
}
function sortRows(app) {
  for (const d of app.body.querySelectorAll("details")) {
    const rows = [...d.children].filter((c) => c.classList.contains("row") && !c.classList.contains("row-buttons") && c.querySelector("label"));
    const key = (r) => {
      const k = r.querySelector("label")?.htmlFor.replace(/^ctl-/, "");
      return (k && app.sortKey?.(k)) ?? app.labelOf(r);
    };
    rows.sort((a, b) => key(a).localeCompare(key(b), void 0, { sensitivity: "base" }));
    const first = [...d.children].find((c) => c.tagName !== "SUMMARY" && !c.classList.contains("note"));
    const mark = document.createComment("");
    d.insertBefore(mark, first ?? null);
    for (const row2 of rows) d.insertBefore(row2, mark);
    mark.remove();
  }
}
function addSearch(app) {
  const box = document.createElement("input");
  box.type = "search";
  box.className = "panel-search";
  box.placeholder = t("Regler suchen …", "Search controls …");
  box.setAttribute("aria-label", t("Regler suchen", "Search controls"));
  app.body.prepend(box);
  const opened = /* @__PURE__ */ new Map();
  box.addEventListener("input", () => {
    const q = box.value.trim().toLocaleLowerCase();
    for (const d of app.body.querySelectorAll("details")) {
      if (!opened.has(d)) opened.set(d, d.open);
      let any = false;
      for (const row2 of d.querySelectorAll(":scope > .row")) {
        const hit = !q || !!row2.querySelector("label") && (app.sucheEnthaelt?.() ? app.labelOf(row2).includes(q) : app.labelOf(row2).startsWith(q));
        row2.classList.toggle("search-hide", !hit);
        any ||= hit;
      }
      for (const n of d.querySelectorAll(":scope > .note")) n.classList.toggle("search-hide", !!q);
      d.classList.toggle("search-hide", !!q && !any);
      d.open = q ? any : opened.get(d) ?? d.open;
    }
    if (!q) opened.clear();
  });
}
function section(app, title, note, open = true) {
  const d = document.createElement("details");
  d.open = open;
  const sum = document.createElement("summary");
  sum.textContent = title;
  d.append(sum);
  if (note) {
    const p = document.createElement("p");
    p.className = "note";
    p.textContent = note;
    d.append(p);
  }
  app.body.append(d);
  app.current = d;
  return app;
}
function row(app, key, label, hint) {
  const row2 = document.createElement("div");
  row2.className = "row";
  const lab = document.createElement("label");
  lab.htmlFor = `ctl-${key}`;
  lab.textContent = label;
  const out = document.createElement("output");
  out.htmlFor = `ctl-${key}`;
  row2.append(lab, out);
  const reset = app.defaults && key in app.defaults ? t(" Doppelklick auf den Namen setzt nur diesen Regler zurück.", " Double-click the name to reset just app control.") : "";
  const info = document.createElement("button");
  info.type = "button";
  info.className = "info";
  info.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="4.8" r="1" fill="currentColor"/><path d="M8 7.2v4.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  info.setAttribute("aria-label", `${t("Erklärung", "Explanation")}: ${label}`);
  info.addEventListener("click", (e) => {
    e.preventDefault();
    app.openDetail(label, `${hint}<p class="reset-hint">${reset}</p>`);
  });
  lab.after(info);
  const short2 = app.short(hint);
  const show = () => app.showTip(row2, short2);
  lab.addEventListener("dblclick", (e) => {
    if (!app.defaults || !(key in app.defaults)) return;
    e.preventDefault();
    app.s[key] = app.defaults[key];
    app.refresh();
    app.onChange(key);
  });
  row2.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") show();
  });
  row2.addEventListener("pointerleave", () => app.hideTip());
  row2.addEventListener("focusin", show);
  row2.addEventListener("focusout", () => app.hideTip());
  (app.current ?? app.body).append(row2);
  return { row: row2, lab, out };
}
function custom(app, el) {
  (app.current ?? app.body).append(el);
  return app;
}
function visible(app, key, on) {
  for (const b of app.bindings) if (b.key === key) b.row.hidden = !on;
}
function disable(app, key, off) {
  for (const b of app.bindings) if (b.key === key) {
    b.row.classList.toggle("off", off);
    for (const el of b.row.querySelectorAll("input, select")) el.disabled = off;
  }
}
function range(app, key, label, min, max, step2, hint, fmt = (v) => String(v)) {
  const { row: row2, out } = app.row(key, label, hint);
  const input = document.createElement("input");
  input.type = "range";
  input.id = `ctl-${key}`;
  input.min = String(min);
  input.max = String(max);
  input.step = String(step2);
  row2.append(input);
  const update = () => {
    input.value = String(app.s[key]);
    out.textContent = fmt(Number(app.s[key]));
  };
  const heavy = Panel.heavy.has(key);
  input.addEventListener("input", () => {
    out.textContent = fmt(Number(input.value));
    if (heavy) return;
    app.s[key] = Number(input.value);
    app.onChange(key);
  });
  if (heavy) input.addEventListener("change", () => {
    app.s[key] = Number(input.value);
    app.onChange(key);
  });
  app.bindings.push({ key, update, row: row2 });
  update();
  return app;
}
function select(app, key, label, options, hint) {
  const { row: row2, out } = app.row(key, label, hint);
  out.remove();
  const sel = document.createElement("select");
  sel.id = `ctl-${key}`;
  for (const [value, text] of options) {
    const o = document.createElement("option");
    o.value = value;
    o.textContent = text;
    sel.append(o);
  }
  row2.classList.add("row-select");
  row2.append(sel);
  const update = () => {
    sel.value = String(app.s[key]);
  };
  sel.addEventListener("change", () => {
    const num = Number(sel.value);
    app.s[key] = typeof app.s[key] === "number" && !Number.isNaN(num) ? num : sel.value;
    app.onChange(key);
  });
  app.bindings.push({ key, update, row: row2 });
  update();
  return app;
}
function toggle(app, key, label, hint) {
  const { row: row2, lab, out } = app.row(key, label, hint);
  out.remove();
  const input = document.createElement("input");
  input.type = "checkbox";
  input.id = `ctl-${key}`;
  row2.classList.add("row-toggle");
  lab.prepend(input);
  const update = () => {
    input.checked = Boolean(app.s[key]);
  };
  input.addEventListener("change", () => {
    app.s[key] = input.checked;
    app.onChange(key);
  });
  app.bindings.push({ key, update, row: row2 });
  update();
  return app;
}
function buttons(app, items, hints = {}) {
  const row2 = document.createElement("div");
  row2.className = "row row-buttons";
  for (const [id, text, fn] of items) {
    const b = document.createElement("button");
    b.type = "button";
    b.id = id;
    b.textContent = text;
    b.addEventListener("click", fn);
    if (hints[id]) {
      b.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") app.showTip(b, app.short(hints[id]));
      });
      b.addEventListener("pointerleave", () => app.hideTip());
      b.addEventListener("focus", () => app.showTip(b, app.short(hints[id])));
      b.addEventListener("blur", () => app.hideTip());
    }
    row2.append(b);
  }
  (app.current ?? app.body).append(row2);
  return app;
}
function file(app, id, label, hint, onFile) {
  const { row: row2, lab, out } = app.row(id, label, hint);
  out.remove();
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.id = `ctl-${id}`;
  input.className = "file";
  lab.htmlFor = input.id;
  row2.classList.add("row-file");
  row2.append(input);
  input.addEventListener("change", () => {
    if (input.files?.[0]) onFile(input.files[0]);
    input.value = "";
  });
  return app;
}
class Panel {
  constructor(root, s, onChange2, defaults) {
    this.s = s;
    this.onChange = onChange2;
    this.defaults = defaults;
    const alteTip = document.getElementById("tip"), alterDetail = document.getElementById("detail");
    this.tip = alteTip ?? document.createElement("div");
    this.tip.id = "tip";
    this.tip.className = "tip";
    this.tip.hidden = true;
    this.detail = alterDetail ?? document.createElement("section");
    this.detail.id = "detail";
    this.detail.className = "detail";
    this.detail.hidden = true;
    this.detail.setAttribute("aria-live", "polite");
    if (!alteTip) document.body.append(this.tip);
    if (!alterDetail) document.body.append(this.detail);
    this.body = document.createElement("div");
    this.body.className = "controls";
    root.append(this.body);
    queueMicrotask(() => {
      this.sortRows();
      this.addSearch();
    });
  }
  s;
  onChange;
  defaults;
  static heavy = /* @__PURE__ */ new Set(["velRes", "dyeRes", "curlRes", "particles"]);
  bindings = [];
  body;
  tip;
  // kleine Blase beim Drüberfahren
  detail;
  // Erklärfenster in der Ecke (über ⓘ)
  current = null;
  /** Optional: Sortierschlüssel je Regler (Gesteinsplanet: Modul-Gruppen bleiben zusammen, bausteine/versionen.js); sonst der Name. */
  sortKey;
  /** Optional: Suche v2 (Gesteinsplanet, verSuche): Treffer irgendwo im Namen; fehlt = v1, nur Namensanfang. */
  sucheEnthaelt;
  labelOf(row2) {
    return labelOf(this, row2);
  }
  sortRows() {
    return sortRows(this);
  }
  addSearch() {
    return addSearch(this);
  }
  short(hint) {
    return short(this, hint);
  }
  showTip(anchor, text) {
    return showTip(this, anchor, text);
  }
  hideTip() {
    return hideTip(this);
  }
  openDetail(title, html) {
    return openDetail(this, title, html);
  }
  section(title, note, open = true) {
    return section(this, title, note, open);
  }
  row(key, label, hint) {
    return row(this, key, label, hint);
  }
  range(key, label, min, max, step2, hint, fmt = (v) => String(v)) {
    return range(this, key, label, min, max, step2, hint, fmt);
  }
  select(key, label, options, hint) {
    return select(this, key, label, options, hint);
  }
  toggle(key, label, hint) {
    return toggle(this, key, label, hint);
  }
  buttons(items, hints = {}) {
    return buttons(this, items, hints);
  }
  file(id, label, hint, onFile) {
    return file(this, id, label, hint, onFile);
  }
  custom(el) {
    return custom(this, el);
  }
  visible(key, on) {
    return visible(this, key, on);
  }
  disable(key, off) {
    return disable(this, key, off);
  }
  refresh() {
    for (const b of this.bindings) b.update();
  }
}
const istGrafik = (d) => /^(Grafik|Graphics)\b/.test(d.querySelector(":scope > summary")?.textContent?.trim() ?? "");
let offen = false;
function knopf() {
  let k = document.getElementById("grafik-knopf");
  if (!k) {
    k = document.createElement("button");
    k.type = "button";
    k.id = "grafik-knopf";
    k.className = "facts-more";
    k.setAttribute("aria-controls", "grafik-links");
    k.addEventListener("click", () => {
      offen = !offen;
      zeige();
    });
  }
  return k;
}
function zeige() {
  const k = knopf(), leiste = document.getElementById("grafik-links");
  k.textContent = offen ? t("Grafik ▴", "Graphics ▴") : t("Grafik ▾", "Graphics ▾");
  k.setAttribute("aria-expanded", String(offen));
  if (leiste) leiste.hidden = !offen;
}
function grafikKnopfEinhaengen() {
  const hud = document.querySelector(".hud");
  if (!hud || !document.getElementById("grafik-links-body")?.childElementCount) return;
  let platz = hud.querySelector(".facts-name");
  if (!platz) {
    platz = hud.querySelector(".grafik-zeile");
    if (!platz) {
      platz = document.createElement("div");
      platz.className = "grafik-zeile";
      hud.append(platz);
    }
  }
  if (platz && knopf().parentElement !== platz) platz.append(knopf());
  zeige();
}
function grafikNachLinks(p) {
  const leiste = document.getElementById("grafik-links");
  const ziel = document.getElementById("grafik-links-body");
  if (!leiste || !ziel) return;
  if (!leiste.dataset.an) {
    leiste.dataset.an = "1";
    const kopf = document.querySelector(".hud");
    if (kopf) new ResizeObserver(() => {
      const oben = kopf.offsetTop + kopf.offsetHeight + 6;
      leiste.style.top = `${oben}px`;
      leiste.style.maxHeight = `calc(100% - ${oben}px - 64px - env(safe-area-inset-bottom, 0px))`;
    }).observe(kopf);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && offen) {
        offen = false;
        zeige();
      }
    });
  }
  queueMicrotask(() => {
    ziel.textContent = "";
    for (const d of [...p.body.querySelectorAll(":scope > details")].filter(istGrafik)) {
      ziel.append(d);
      const s = d.querySelector(":scope > summary");
      if (s?.firstChild?.nodeType === Node.TEXT_NODE) s.firstChild.textContent = s.firstChild.textContent.replace(/^\s*(Grafik|Graphics):\s*/, "");
    }
    const erster = ziel.querySelector(":scope > details");
    if (erster && !ziel.querySelector(":scope > details[open]")) erster.open = true;
    grafikKnopfEinhaengen();
  });
}
function buildUI(app) {
  const root = app.menuWurzel ?? document.getElementById("panel-body");
  root.innerHTML = "";
  const on = (key) => app.onChange(key);
  const pct = (v) => `${Math.round(v * 100)} %`;
  const f2 = (v) => v.toFixed(2);
  const f3 = (v) => v.toFixed(3);
  const n = (v) => v >= 1e6 ? `${(v / 1048576).toFixed(v % 1048576 ? 2 : 0)} ${t("Mio.", "M")}` : v >= 1e3 ? `${Math.round(v / 1024)} k` : String(v);
  const fx = (f) => `<code class="fx">${f}</code>`;
  const presetName = (name) => ({ Neptun: t("Neptun", "Neptune"), "Heißer Jupiter": t("Heißer Jupiter", "Hot Jupiter") })[name] ?? name;
  const lim = { velRes: 1024, dyeRes: 8192, curlRes: 4096, particles: 67108864 };
  app.panel = new Panel(root, app.S, on, DEFAULTS);
  const k = { app, pct, f2, f3, n, fx, presetName, lim };
  const p = app.panel;
  abschnittPlanet(p, k);
  abschnittZufall(p, k);
  abschnittVerfahren(p);
  abschnittZeit(p, k);
  abschnittWind(p, k);
  abschnittStuerme(p, k);
  abschnittWolkenfarbe(p, k);
  abschnittCurl(p, k);
  abschnittPartikel(p, k);
  abschnittRelief(p, k);
  abschnittLicht(p, k);
  abschnittGrafik(p, k);
  app.panel.section(t("Speichern und Rückgängig", "Save and undo"), t("Strg+Z / Strg+Y machen Änderungen rückgängig. Doppelklick auf einen Reglernamen setzt nur diesen zurück.", "Ctrl+Z / Ctrl+Y undo and redo. Double-click a control name to reset just that control."));
  app.buildSaveSection();
  app.panel.section(t("Diagnose", "Diagnostics"), void 0, false).buttons([
    ["btn-film", t("🎞 Filmstreifen aufnehmen", "🎞 Record film strip"), () => app.recordFilmstrip()],
    ["btn-selftest", t("Kanten-Selbsttest", "Seam self-test"), () => app.runSelftest()]
  ], {
    "btn-film": t(
      "Nimmt 8 Bilder im Abstand von 2 s auf und speichert sie als ein PNG mit Einstellungen und fps. Zeigt Bewegung, die ein einzelnes Standbild nicht zeigt. Gut zum Anhängen an ein GitHub-Issue.",
      "Takes 8 frames 2 s apart and saves them as one PNG with settings and fps. Shows motion a single still cannot. Good for attaching to a GitHub issue."
    ),
    "btn-selftest": t(
      "Misst auf deiner Grafikkarte, ob die Cubemap-Abtastung an Würfelkanten nahtlos ist. Wenn nicht, schaltet er die exakte Abtastung ein.",
      "Measures on your GPU whether cube-map sampling is seamless at cube edges. If not, it turns on exact sampling."
    )
  }).toggle(
    "seamless",
    t("Exakte Kanten", "Exact edges"),
    t(
      "Tastet an Würfelkanten die Nachbartexel einzeln ab, statt der Hardware zu vertrauen. Nur nötig, wenn der Selbsttest eine Naht findet; kostet etwas Leistung.",
      "Samples neighbouring texels one by one at cube edges instead of trusting the hardware. Only needed if the self-test finds a seam; costs some performance."
    )
  ).custom(app.diagNote());
  if (!app.kopflos) grafikNachLinks(p);
  if (!app.kopflos) app.buildToolbar();
  app.updateVisibility();
  if (!app.kopflos) app.applyStaticText();
}
function updateInfo(app) {
  const info = document.getElementById("planet-info");
  if (!info) return;
  const p = app.preset;
  const f = p.facts;
  const nf = (v, d = 0) => v.toLocaleString(lang === "de" ? "de-DE" : "en-US", { maximumFractionDigits: d });
  const rows = [];
  if (f) {
    const earthD = f.diameterKm / 12742;
    rows.push([t("Durchmesser", "Diameter"), `${nf(f.diameterKm)} km (${nf(earthD, 1)}× ${t("Erde", "Earth")})`]);
    rows.push([t("Abstand zum Stern", "Distance to star"), `${nf(f.distanceAU, f.distanceAU < 1 ? 3 : 2)} AE`.replace("AE", t("AE", "AU"))]);
    rows.push([t("Jahr", "Year"), f.yearDays < 400 ? `${nf(f.yearDays, 1)} ${t("Tage", "days")}` : `${nf(f.yearDays / 365.25, 1)} ${t("Erdjahre", "Earth years")}`]);
    rows.push([t("Tag", "Day"), f.locked ? t(`gebunden (= Jahr)`, "tidally locked (= year)") : `${nf(p.rotationHours, 1)} h`]);
    rows.push([t("Temperatur", "Temperature"), `${nf(f.tempC)} °C ${t("(Wolkenobergrenze)", "(cloud tops)")}`]);
    rows.push([t("Schwerkraft", "Gravity"), `${nf(f.gravity, 1)} m/s² (${nf(f.gravity / 9.81, 2)} g)`]);
    rows.push([t("Stärkste Winde", "Fastest winds"), `${nf(f.windMs)} m/s (${nf(f.windMs * 3.6)} km/h)`]);
    rows.push([t("Wolken aus", "Clouds of"), t(f.clouds[0], f.clouds[1])]);
    rows.push([t("Monde", "Moons"), nf(f.moons)]);
  } else {
    rows.push([t("Tag", "Day"), `${nf(p.rotationHours, 1)} h`]);
  }
  rows.push([t("Achsneigung", "Axial tilt"), `${nf(p.tilt, 1)}°`]);
  rows.push([t("Abplattung", "Oblateness"), nf(p.oblateness, 3)]);
  rows.push([t("Stürme", "Storms"), String(p.storms.length)]);
  const esc = (x) => x.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const short2 = rows.filter(([k]) => k === t("Durchmesser", "Diameter") || k === t("Tag", "Day"));
  const shown = ANSICHT.factsOpen ? rows : short2;
  info.innerHTML = `<div class="facts-name">${esc(p.name)}${f?.note && ANSICHT.factsOpen ? ` <span>· ${esc(t(f.note[0], f.note[1]))}</span>` : ""} <button type="button" class="facts-more" aria-expanded="${ANSICHT.factsOpen}">${ANSICHT.factsOpen ? t("weniger ▴", "less ▴") : t("mehr ▾", "more ▾")}</button></div><dl class="facts${ANSICHT.factsOpen ? "" : " short"}">${shown.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
  info.querySelector(".facts-more")?.addEventListener("click", () => {
    ANSICHT.factsOpen = !ANSICHT.factsOpen;
    app.updateInfo();
  });
  grafikKnopfEinhaengen();
}
function buildToolbar(app) {
  const bar = document.getElementById("toolbar");
  if (!bar) return;
  bar.innerHTML = "";
  const mk = (id, label, title, fn) => {
    const b = document.createElement("button");
    b.type = "button";
    b.id = id;
    b.textContent = label;
    b.title = title;
    b.addEventListener("click", fn);
    bar.append(b);
    return b;
  };
  mk(
    "btn-warm",
    t("⏩ 20 s", "⏩ 20 s"),
    t("20 Sekunden Simulationszeit vorspulen: sofort den eingeschwungenen Zustand sehen.", "Skip 20 seconds of simulation time: see the settled state right away."),
    () => app.skip(20)
  );
  mk("btn-warm60", t("⏩ 60 s", "⏩ 60 s"), t("60 Sekunden Simulationszeit vorspulen.", "Skip 60 seconds of simulation time."), () => app.skip(60));
  mk("btn-warm600", t("⏩ 600 s", "⏩ 600 s"), t("10 Minuten Simulationszeit vorspulen. Dauert je nach Grafikkarte einige Sekunden.", "Skip 10 minutes of simulation time. Takes a few seconds depending on the GPU."), () => app.skip(600));
  const pause = mk("btn-pause", app.S.paused ? t("▶ Weiter", "▶ Resume") : t("⏸ Pause", "⏸ Pause"), t("Simulation anhalten oder weiterlaufen lassen.", "Pause or resume the simulation."), () => {
    app.S.paused = !app.S.paused;
    pause.textContent = app.S.paused ? t("▶ Weiter", "▶ Resume") : t("⏸ Pause", "⏸ Pause");
  });
  mk(
    "btn-reset",
    t("↻ Neuer Lauf", "↻ New run"),
    t("Gleicher Planet, gleiche Regler, neu gewürfelte Turbulenz.", "Same planet, same controls, freshly rolled turbulence."),
    () => {
      app.runSeed = Math.floor(Math.random() * 1e5);
      app.needsInit = true;
    }
  );
}
function resetSettings(app) {
  const keep = {
    preset: app.S.preset,
    quality: app.S.quality,
    velRes: app.S.velRes,
    dyeRes: app.S.dyeRes,
    curlRes: app.S.curlRes,
    particles: app.S.particles,
    seed: app.S.seed,
    rndFamily: app.S.rndFamily,
    rndBands: app.S.rndBands,
    rndStorms: app.S.rndStorms,
    rndRings: app.S.rndRings
  };
  const retroChanged = app.S.retro !== DEFAULTS.retro;
  Object.assign(app.S, DEFAULTS, keep);
  app.applyPreset();
  if (retroChanged) app.spin = -app.spin;
  canvas.classList.toggle("map", app.S.map);
  app.updateVisibility();
  app.panel.refresh();
  app.buildToolbar();
  app.remember();
}
function updateVisibility(app) {
  const fluid = app.flowMode() === "fluid", look = app.lookMode();
  for (const k of ["jetRelax", "omega", "turbulence", "turbScale", "confinement", "drag", "iterations", "velRes", "bfecc", "stormSpawn", "kickLife", "stormHold"]) app.panel.visible(k, fluid);
  for (const k of ["curlStrength", "curlFreq", "curlSpeed", "curlOctaves", "vortexCount", "vortexStrength", "curlRes"]) app.panel.visible(k, !fluid);
  for (const k of ["particles", "lifetime", "opacity", "blur", "viewFocus"]) app.panel.visible(k, look !== "dye");
  app.panel.visible("fade", look === "pure");
  for (const k of ["bandRelax", "fineStripes", "convection", "stormTint"]) app.panel.visible(k, look !== "pure");
  for (const k of ["reliefCoarse", "reliefFine", "reliefSize", "reliefAdapt"]) app.panel.visible(k, app.S.reliefMulti);
  grafikSichtbar(app);
  for (const d of document.querySelectorAll("#panel-body details")) {
    const rows = [...d.querySelectorAll(".row")];
    d.hidden = rows.length > 0 && rows.every((r) => r.hidden);
  }
}
const PAGES = [
  { kind: "gas", file: "index.html", de: "Gasriese", en: "Gas giant" },
  { kind: "rocky", file: "index.html?body=rocky", de: "Gesteinsplanet", en: "Rocky planet" },
  { kind: "moon", file: "index.html?body=moon", de: "Mond", en: "Moon" },
  { kind: "asteroid", file: "", de: "Asteroid", en: "Asteroid", soon: [
    "Kommt später. Module: unregelmäßige Form + Krater + Seed + Gesteinsfarbe. Keine Atmosphäre.",
    "Coming later. Modules: irregular shape + craters + seed + rock colour. No atmosphere."
  ] },
  { kind: "lava", file: "", de: "Lavaplanet", en: "Lava planet", soon: [
    "Kommt später. Module: Gelände + Vulkane aus dem Gesteinsplaneten, Lava statt Meer, glühende Risse, dünne Atmosphäre.",
    "Coming later. Modules: terrain + volcanoes from the rocky planet, lava instead of sea, glowing cracks, thin atmosphere."
  ] },
  { kind: "welt", file: "index.html?body=welt", de: "Sonnensystem", en: "Solar system" },
  { kind: "galaxy", file: "", de: "Galaxie", en: "Galaxy", soon: [
    "Kommt später. Viele Sonnensysteme in einer Karte; ein System wird erst geöffnet, wenn man hineinfliegt.",
    "Coming later. Many solar systems in one map; a system only opens when you fly into it."
  ] }
];
const VERSIONS = [
  ["", "aktuell", "current"],
  ["gas-v0.1.html", "Gasriese v0.1 (eingefroren)", "Gas giant v0.1 (frozen)"],
  ["gas-v0.4.html", "Gasriese v0.4 (eingefroren)", "Gas giant v0.4 (frozen)"],
  ["planets-v21.html", "Gesteinsplanet v21: Wolken an Bergen (eingefroren)", "Rocky planet v21: clouds at mountains (frozen)"],
  ["planets-v22.html", "Gesteinsplanet v22: Kantenfix/Quadtree (eingefroren)", "Rocky planet v22: edge fix/quadtree (frozen)"],
  ["planets-v23.html", "Gesteinsplanet v23: erste Flüsse + Vulkane (eingefroren)", "Rocky planet v23: first rivers + volcanoes (frozen)"],
  ["planets-v24.html", "Gesteinsplanet v24 (eingefroren)", "Rocky planet v24 (frozen)"],
  ["planets-v25.html", "Gesteinsplanet v25 (eingefroren)", "Rocky planet v25 (frozen)"]
];
const ONLINE = "https://loveascent.github.io/procedural-planets/";
function pageHref(file2) {
  const lone = location.protocol === "file:" && !/procedural-planets\//.test(location.pathname);
  return lone ? ONLINE + file2 : file2;
}
function initShell(current) {
  const nav = document.getElementById("ptype");
  if (nav) {
    nav.setAttribute("aria-label", t("Planetentyp", "Planet type"));
    nav.innerHTML = "";
    for (const p of PAGES) {
      if (p.soon) {
        const g = document.createElement("span");
        g.textContent = t(p.de, p.en);
        g.className = "soon";
        g.title = t(...p.soon);
        g.setAttribute("aria-disabled", "true");
        nav.append(g);
        continue;
      }
      const a = document.createElement("a");
      a.textContent = t(p.de, p.en);
      a.href = pageHref(p.file);
      if (p.kind === current) a.setAttribute("aria-current", "page");
      nav.append(a);
    }
  }
  const head = nav?.parentElement;
  if (head && !document.getElementById("ver-switch")) {
    const sel = document.createElement("select");
    sel.id = "ver-switch";
    sel.setAttribute("aria-label", t("Version", "Version"));
    sel.style.cssText = "width: auto; flex: 0 1 7.5em; min-width: 0;";
    head.insertBefore(sel, document.getElementById("lang"));
    sel.addEventListener("change", () => {
      if (sel.value) location.href = pageHref(sel.value);
    });
  }
  const vs = document.getElementById("ver-switch");
  if (vs) {
    vs.innerHTML = "";
    for (const [file2, de, en] of VERSIONS) {
      const o = document.createElement("option");
      o.value = file2;
      o.textContent = t(de, en);
      vs.append(o);
    }
    vs.value = "";
  }
  const lb = document.getElementById("lang");
  if (lb) lb.textContent = t("EN", "DE");
}
function applyStaticText(app) {
  const ver = document.getElementById("version");
  if (ver) ver.textContent = "argh-live";
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set("hint", t("ziehen zum Drehen, Mausrad oder zwei Finger zum Zoomen", "drag to rotate, scroll or pinch to zoom"));
  set("load-title", t("Atmosphäre wird eingeschwungen", "Spinning up the atmosphere"));
  set("panel-title", t("Regler", "Controls"));
  initShell("gas");
  const lb = document.getElementById("lang");
  if (lb) lb.setAttribute("aria-label", t("Sprache: Englisch", "Language: German"));
  const credits = document.getElementById("credits");
  if (credits) credits.innerHTML = t(
    'Echtzeit-WebGPU, keine Bilddateien. Idee: loveascent. Verfahren nach <a href="https://mofu-dev.com/en/blog/stable-fluids/" target="_blank" rel="noopener">mofu</a>, <a href="https://jasper-r.github.io/gas-giant" target="_blank" rel="noopener">jasper-r</a> und Gaseous Giganticus. <a href="https://github.com/loveascent/procedural-planets" target="_blank" rel="noopener">Quellcode</a>',
    'Real-time WebGPU, no image files. Idea: loveascent. Methods after <a href="https://mofu-dev.com/en/blog/stable-fluids/" target="_blank" rel="noopener">mofu</a>, <a href="https://jasper-r.github.io/gas-giant" target="_blank" rel="noopener">jasper-r</a> and Gaseous Giganticus. <a href="https://github.com/loveascent/procedural-planets" target="_blank" rel="noopener">Source code</a>'
  );
  app.updateInfo();
}
function toggleLang(app) {
  setLang(lang === "de" ? "en" : "de");
  app.buildUI();
}
function formulaNote(_app, f) {
  const p = document.createElement("p");
  p.className = "note formula";
  p.innerHTML = `<code class="fx">${f}</code>`;
  return p;
}
function diagNote(_app) {
  const p = document.createElement("p");
  p.className = "note";
  p.id = "diag-msg";
  p.setAttribute("aria-live", "polite");
  return p;
}
function bindInput(app) {
  const pointers = /* @__PURE__ */ new Map();
  let pinch = 0;
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  const end = (e) => {
    pointers.delete(e.pointerId);
    pinch = 0;
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointermove", (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) app.zoom(pinch / d);
      pinch = d;
      return;
    }
    if (app.S.map) return;
    app.cam.yaw -= (e.clientX - prev.x) * 6e-3;
    app.cam.pitch = Math.max(-1.45, Math.min(1.45, app.cam.pitch + (e.clientY - prev.y) * 6e-3));
  });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    app.zoom(Math.exp(e.deltaY * 1e-3));
  }, { passive: false });
}
function zoom(app, f) {
  app.cam.dist = Math.max(1.25, Math.min(8, app.cam.dist * f));
}
function stateKey(app) {
  const o = { run: app.runSeed, warm: app.warmSteps };
  for (const [k, v] of Object.entries(app.S)) {
    if (k.startsWith("fx") && !((k === "fxSimRate" || k === "fxCare") && v !== DEFAULTS[k])) continue;
    if (!VIEW_ONLY.has(k)) o[k] = v;
  }
  return JSON.stringify(o);
}
function db(_app) {
  return new Promise((res, rej) => {
    const q = indexedDB.open("procedural-planets", 1);
    q.onupgradeneeded = () => q.result.createObjectStore("state");
    q.onsuccess = () => res(q.result);
    q.onerror = () => rej(q.error);
  });
}
function fieldsToKeep(app) {
  return [app.vel[app.vc], app.prs[app.pc], app.dye[app.dc], app.flow].filter((f) => !!f);
}
async function readField(app, f) {
  const bpr = Math.ceil(f.n * 8 / 256) * 256;
  const buf = app.device.createBuffer({ size: bpr * f.n * 6, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
  const enc = app.device.createCommandEncoder();
  enc.copyTextureToBuffer({ texture: f.tex }, { buffer: buf, bytesPerRow: bpr, rowsPerImage: f.n }, [f.n, f.n, 6]);
  app.device.queue.submit([enc.finish()]);
  await buf.mapAsync(GPUMapMode.READ);
  const out = buf.getMappedRange().slice(0);
  buf.destroy();
  return out;
}
async function saveState(app) {
  if (!app.S.remember || app.offscreen) return;
  try {
    const key = app.stateKey();
    const fields = await Promise.all(app.fieldsToKeep().map((f) => app.readField(f)));
    const db2 = await app.db();
    const tx = db2.transaction("state", "readwrite");
    const st = tx.objectStore("state");
    st.clear();
    st.put({ fields, time: app.time, storms: app.storms, vc: app.vc, pc: app.pc, dc: app.dc }, key);
  } catch (e) {
    console.warn("Zustand merken:", e);
  }
}
async function loadState(app) {
  try {
    const key = app.stateKey();
    const db2 = await app.db();
    const rec = await new Promise((res, rej) => {
      const q = db2.transaction("state").objectStore("state").get(key);
      q.onsuccess = () => res(q.result);
      q.onerror = () => rej(q.error);
    });
    if (!rec || key !== app.stateKey()) return;
    const fs = app.fieldsToKeep();
    if (rec.fields.length !== fs.length) return;
    fs.forEach((f, i) => {
      const bpr = Math.ceil(f.n * 8 / 256) * 256;
      if (rec.fields[i].byteLength !== bpr * f.n * 6) throw new Error("size");
      app.device.queue.writeTexture({ texture: f.tex }, rec.fields[i], { bytesPerRow: bpr, rowsPerImage: f.n }, [f.n, f.n, 6]);
    });
    app.time = rec.time;
    app.storms = rec.storms;
    app.restored = true;
    app.warm = 0;
    app.warmTotal = 0;
    showLoading(false);
    app.faceMainStorm();
  } catch (e) {
    console.warn("Zustand laden:", e);
  }
}
const SCHWER_MS = 40;
function rueckstau() {
  let offen2 = 0, dauer = 0;
  return {
    voll: () => offen2 >= (dauer > SCHWER_MS ? 1 : 2),
    abgegeben(queue) {
      const start = performance.now(), vorher = offen2++;
      const fertig = () => {
        offen2--;
        dauer = (performance.now() - start) / (vorher + 1);
      };
      queue.onSubmittedWorkDone().then(fertig, fertig);
    }
  };
}
function starteSchleife(app) {
  const stau = rueckstau();
  const loop = async (now) => {
    if (stau.voll() || zuFrueh(app.S.fxCap, now, app.last) || app.S.fxIdle && !document.hasFocus() && zuFrueh(10, now, app.last)) {
      requestAnimationFrame(loop);
      return;
    }
    const real = Math.min((now - app.last) / 1e3, 0.1);
    app.last = now;
    app.resize();
    app.initIfNeeded();
    if (app.stepMs === 0 && !app.S.paused) await messeSchritt(app);
    if (app.warm > 0 && !app.S.paused) {
      await app.warmBatch();
    } else {
      app.fpsAcc += real;
      app.fpsFrames++;
      if (app.fpsAcc > 0.5) {
        const lapse = app.S.timeScale !== 1 ? ` · ${t("Zeitraffer", "time lapse")} ${app.achieved.toFixed(1)}×` : "";
        app.fpsNow = Math.round(app.fpsFrames / app.fpsAcc);
        const echt = app.gfx && app.gfx.echtJe > 1 ? ` · ${t("davon echt gerechnet", "really rendered")} ${Math.round(app.fpsNow / app.gfx.echtJe)}` : "";
        fpsEl.textContent = `${app.fpsNow} fps${echt}${lapse}`;
        app.fpsAcc = 0;
        app.fpsFrames = 0;
      }
      if (app.S.fxIdle && ruht(app)) fpsEl.textContent = t("Standbild (nicht neu gezeichnet)", "still image (not redrawn)");
      else {
        app.frameOnce(real);
        stau.abgegeben(app.device.queue);
      }
      app.adaptScale(real);
      if (app.grab) {
        const g = app.grab;
        app.grab = null;
        await g();
      }
      if (app.offscreen) await app.device.queue.onSubmittedWorkDone();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
function initIfNeeded(app) {
  if (!app.needsInit && !app.needsDye) return;
  abschliessen(app);
  const init = app.device.createCommandEncoder();
  if (app.needsInit) {
    app.time = 0;
    app.stepAcc = 0;
  }
  app.writeSim(0, true);
  app.initFields(init, app.needsInit);
  app.device.queue.submit([init.finish()]);
  app.warm = app.needsInit ? app.warmSteps : Math.max(app.warm, Math.min(300, app.warmSteps));
  app.warmTotal = app.warm;
  app.warmStart = performance.now();
  app.manualSkip = false;
  const fresh = app.needsInit;
  app.needsInit = false;
  app.needsDye = false;
  showLoading(app.warm > 0);
  app.restored = false;
  if (fresh && app.warm === 0 && !app.kopflos) app.faceMainStorm();
  if (fresh && app.S.remember) void app.loadState();
}
async function messeSchritt(app) {
  abschliessen(app);
  app.submitStep();
  app.submitStep();
  await app.device.queue.onSubmittedWorkDone();
  let best = Infinity;
  for (let m = 0; m < 3; m++) {
    const t0 = performance.now();
    for (let k = 0; k < PROBE_STEPS; k++) app.submitStep();
    await app.device.queue.onSubmittedWorkDone();
    best = Math.min(best, (performance.now() - t0) / PROBE_STEPS);
  }
  app.stepMs = Math.max(0.01, best);
  if (app.S.autoQuality && !app.calibrated) app.calibrate();
}
async function warmBatch(app) {
  abschliessen(app);
  const n = app.warmRate;
  const t0 = performance.now();
  for (let k = 0; k < n && app.warm > 0; k++, app.warm--) app.submitStep();
  await app.device.queue.onSubmittedWorkDone();
  const ms = (performance.now() - t0) / Math.max(n, 1);
  app.stepMs = app.stepMs > 0 ? app.stepMs * 0.7 + ms * 0.3 : ms;
  app.warmRate = Math.min(1024, Math.max(1, Math.round(40 / app.stepMs)));
  const done = app.warmTotal - app.warm;
  if (app.S.autoQuality && !app.calibrated && done >= 90) app.calibrate();
  if (done >= 90 && !app.offscreen && !app.manualSkip) {
    const left = Math.max(0, Math.floor((MAX_LOAD_MS - (performance.now() - app.warmStart)) / app.stepMs));
    if (app.warm > left) {
      app.warm = left;
      app.warmTotal = done + left;
    }
  }
  loadBar.style.width = `${Math.round(100 * (app.warmTotal - app.warm) / Math.max(app.warmTotal, 1))}%`;
  fpsEl.textContent = "– fps";
  if (app.warm === 0) {
    showLoading(false);
    app.manualSkip = false;
    if (!app.restored) void app.saveState();
    app.faceMainStorm();
  }
}
function skip(app, seconds) {
  const steps = Math.round(seconds / DT);
  app.warm = steps;
  app.warmTotal = steps;
  app.warmStart = performance.now();
  app.manualSkip = true;
  showLoading(true);
}
const STRUKTUR = (
  /* wgsl */
  `
// Gemeinsame Bausteine für alle Compute-Shader.
// Alle Felder liegen als Cubemap (6 Ebenen) auf der Einheitskugel.
// Vektoren (Wind) werden als 3D-Tangentialvektoren in Körperkoordinaten gespeichert,
// dadurch gibt es keine Pol-Singularität und keine Sonderfälle an Würfelkanten.

const PI = 3.14159265359;
const MAX_STORMS = 16u;

struct Sim {
  dt: f32, time: f32, frame: f32, velN: f32,
  dyeN: f32, flowN: f32, vortexStrength: f32, omega: f32,
  jetStrength: f32, jetRelax: f32, turbulence: f32, turbScale: f32,
  confinement: f32, drag: f32, fineStripes: f32, bfecc: f32,
  bandRelax: f32, convection: f32, stormStrength: f32, stormCount: f32,
  curlStrength: f32, curlFreq: f32, curlSpeed: f32, curlOctaves: f32,
  particleCount: f32, lifetime: f32, opacity: f32, blur: f32,
  seed: f32, bandWobble: f32, stormTint: f32, vortexCount: f32,
  cloud: vec4f,                 // Farbe aufsteigender Konvektionswolken (linear RGB)
  centre: vec4f,                // Partikel-Schiene: rgb Mittelfarbe, zu der die Textur verblasst; w Verblass-Rate (1/s)
  view: vec4f,                  // xyz Kamerarichtung in Körperkoordinaten, w Anteil der Partikel im Sichtfeld
  mode: vec4f,                  // x 1 = reine Partikel (jasper-r), y Strudel-Antrieb (Geschwindigkeit), zw frei
  jets: array<vec4f, 16>,       // 64 Stützstellen, Breite −90°..+90°, Einheit rad/s bei jetStrength 1
  bands: array<vec4f, 64>,      // Bandfarbe (linear RGB) je Breite
  storms: array<vec4f, 16>,     // xyz Zentrum (Körperkoordinaten), w Radius in rad
  stormInfo: array<vec4f, 16>,  // x Drehsinn·Stärke, yzw Farbe
  stormWeight: array<vec4f, 4>, // wie stark jeder Sturm gerade angetrieben wird (0 = frei)
};

@group(0) @binding(0) var<uniform> S: Sim;
`
);
const WUERFEL = (
  /* wgsl */
  `
// ---------- Cubemap-Abbildung (WebGPU-Konvention: +X −X +Y −Y +Z −Z) ----------

fn faceDir(face: u32, st: vec2f) -> vec3f {
  let a = st.x * 2.0 - 1.0;
  let b = st.y * 2.0 - 1.0;
  switch face {
    case 0u: { return normalize(vec3f(1.0, -b, -a)); }
    case 1u: { return normalize(vec3f(-1.0, -b, a)); }
    case 2u: { return normalize(vec3f(a, 1.0, b)); }
    case 3u: { return normalize(vec3f(a, -1.0, -b)); }
    case 4u: { return normalize(vec3f(a, -b, 1.0)); }
    default: { return normalize(vec3f(-a, -b, -1.0)); }
  }
}

// Richtung -> (st in [0,1]², Fläche) ohne Begrenzung.
fn cubeUV(d: vec3f) -> vec3f {
  let ad = abs(d);
  var face = 0.0; var sc = 0.0; var tc = 0.0; var ma = 1.0;
  if (ad.x >= ad.y && ad.x >= ad.z) {
    ma = ad.x;
    if (d.x > 0.0) { face = 0.0; sc = -d.z; } else { face = 1.0; sc = d.z; }
    tc = -d.y;
  } else if (ad.y >= ad.z) {
    ma = ad.y;
    if (d.y > 0.0) { face = 2.0; tc = d.z; } else { face = 3.0; tc = -d.z; }
    sc = d.x;
  } else {
    ma = ad.z;
    if (d.z > 0.0) { face = 4.0; sc = d.x; } else { face = 5.0; sc = -d.x; }
    tc = -d.y;
  }
  return vec3f(vec2f(sc, tc) / ma * 0.5 + 0.5, face);
}

// Nahtloses bilineares Abtasten der Würfelfelder.
// Gemessen: das Hardware-Abtasten über Würfelkanten weicht bis zu 500-mal stärker ab als im
// Flächeninneren. Weil die Farbe jeden Schritt neu abgetastet wird, wachsen daraus Narben.
// Darum: im Inneren tastet die Hardware ab (dort exakt); nahe der Kante werden die vier
// Nachbar-Texel einzeln geholt, Texel jenseits der Kante über ihre Richtung auf der Nachbarfläche.
fn loadDir(t: texture_2d_array<f32>, s: sampler, q: vec3f) -> vec4f {
  let u = cubeUV(q);
  return textureSampleLevel(t, s, u.xy, i32(u.z), 0.0);
}

fn sampleCube(t: texture_2d_array<f32>, s: sampler, p: vec3f) -> vec4f {
  let n = f32(textureDimensions(t).x);
  let u = cubeUV(p);
  let x = u.xy * n - 0.5;
  if (all(x >= vec2f(0.0)) && all(x <= vec2f(n - 1.0))) {
    return textureSampleLevel(t, s, u.xy, i32(u.z), 0.0);
  }
  let i0 = floor(x);
  let f = x - i0;
  let face = u32(u.z);
  var c: array<vec4f, 4>;
  for (var k = 0u; k < 4u; k++) {
    let ij = i0 + vec2f(f32(k & 1u), f32(k >> 1u));
    if (all(ij >= vec2f(0.0)) && all(ij <= vec2f(n - 1.0))) {
      c[k] = textureLoad(t, vec2i(ij), i32(face), 0);
    } else {
      c[k] = loadDir(t, s, faceDir(face, (ij + 0.5) / n));
    }
  }
  return mix(mix(c[0], c[1], f.x), mix(c[2], c[3], f.x), f.y);
}

// Richtung -> (Fläche, Texel) für Schreibzugriffe aus Partikeln.
fn dirToTexel(d: vec3f, n: u32) -> vec3u {
  let ad = abs(d);
  var face = 0u; var sc = 0.0; var tc = 0.0; var ma = 1.0;
  if (ad.x >= ad.y && ad.x >= ad.z) {
    ma = ad.x;
    if (d.x > 0.0) { face = 0u; sc = -d.z; } else { face = 1u; sc = d.z; }
    tc = -d.y;
  } else if (ad.y >= ad.z) {
    ma = ad.y;
    if (d.y > 0.0) { face = 2u; tc = d.z; } else { face = 3u; tc = -d.z; }
    sc = d.x;
  } else {
    ma = ad.z;
    if (d.z > 0.0) { face = 4u; sc = d.x; } else { face = 5u; sc = -d.x; }
    tc = -d.y;
  }
  let st = clamp(vec2f(sc, tc) / ma * 0.5 + 0.5, vec2f(0.0), vec2f(0.99999));
  let px = vec2u(st * f32(n));
  return vec3u(px, face);
}

// Orthonormale Tangentenbasis. Die Wahl darf von Punkt zu Punkt springen,
// weil Divergenz, Laplace und Gradient unabhängig von der Basisdrehung sind.
fn tangentBasis(p: vec3f) -> mat2x3f {
  let helper = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(p.y) < 0.9);
  let e1 = normalize(cross(helper, p));
  let e2 = cross(p, e1);
  return mat2x3f(e1, e2);
}

fn east(p: vec3f) -> vec3f {
  let e = cross(vec3f(0.0, 1.0, 0.0), p);
  let l = length(e);
  return select(vec3f(1.0, 0.0, 0.0), e / l, l > 1e-5);
}

fn latitude(p: vec3f) -> f32 { return asin(clamp(p.y, -1.0, 1.0)); }

fn stepOn(p: vec3f, v: vec3f) -> vec3f { return normalize(p + v); }

fn tangent(p: vec3f, v: vec3f) -> vec3f { return v - p * dot(p, v); }
`
);
const TABELLEN = (
  /* wgsl */
  `
// ---------- Tabellen ----------

fn jetAt(lat: f32) -> f32 {
  let x = clamp((lat / PI + 0.5) * 63.0, 0.0, 63.0);
  let i = u32(floor(x));
  let j = min(i + 1u, 63u);
  let a = S.jets[i / 4u][i % 4u];
  let b = S.jets[j / 4u][j % 4u];
  return mix(a, b, fract(x)) * S.jetStrength;
}

fn bandAt(lat: f32) -> vec3f {
  let x = clamp((lat / PI + 0.5) * 63.0, 0.0, 63.0);
  let i = u32(floor(x));
  let j = min(i + 1u, 63u);
  return mix(S.bands[i].rgb, S.bands[j].rgb, fract(x));
}
`
);
const RAUSCHEN = (
  /* wgsl */
  `
// ---------- Zufall und Rauschen ----------

fn pcg3d(v0: vec3u) -> vec3u {
  var v = v0 * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> vec3u(16u);
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}

fn hash3(i: vec3f) -> vec3f {
  let h = pcg3d(bitcast<vec3u>(vec3i(i)));
  return vec3f(h) * (2.0 / 4294967295.0) - 1.0;
}

fn rand4(a: u32, b: u32) -> vec4f {
  let h = pcg3d(vec3u(a, b, 0x9e3779b9u));
  let g = pcg3d(h.zxy ^ vec3u(b, a, 7u));
  return vec4f(vec3f(h), f32(g.x)) / 4294967295.0;
}

// Gradientenrauschen mit analytischer Ableitung: x = Wert, yzw = Gradient.
fn noised(x: vec3f) -> vec4f {
  let i = floor(x);
  let f = fract(x);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);

  let ga = hash3(i + vec3f(0.0, 0.0, 0.0));
  let gb = hash3(i + vec3f(1.0, 0.0, 0.0));
  let gc = hash3(i + vec3f(0.0, 1.0, 0.0));
  let gd = hash3(i + vec3f(1.0, 1.0, 0.0));
  let ge = hash3(i + vec3f(0.0, 0.0, 1.0));
  let gf = hash3(i + vec3f(1.0, 0.0, 1.0));
  let gg = hash3(i + vec3f(0.0, 1.0, 1.0));
  let gh = hash3(i + vec3f(1.0, 1.0, 1.0));

  let va = dot(ga, f - vec3f(0.0, 0.0, 0.0));
  let vb = dot(gb, f - vec3f(1.0, 0.0, 0.0));
  let vc = dot(gc, f - vec3f(0.0, 1.0, 0.0));
  let vd = dot(gd, f - vec3f(1.0, 1.0, 0.0));
  let ve = dot(ge, f - vec3f(0.0, 0.0, 1.0));
  let vf = dot(gf, f - vec3f(1.0, 0.0, 1.0));
  let vg = dot(gg, f - vec3f(0.0, 1.0, 1.0));
  let vh = dot(gh, f - vec3f(1.0, 1.0, 1.0));

  let k0 = va;
  let k1 = vb - va;
  let k2 = vc - va;
  let k3 = ve - va;
  let k4 = va - vb - vc + vd;
  let k5 = va - vc - ve + vg;
  let k6 = va - vb - ve + vf;
  let k7 = -va + vb + vc - vd + ve - vf - vg + vh;

  let value = k0 + u.x * k1 + u.y * k2 + u.z * k3 + u.x * u.y * k4 + u.y * u.z * k5
            + u.z * u.x * k6 + u.x * u.y * u.z * k7;

  let grad = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.z * (ge - ga)
           + u.x * u.y * (ga - gb - gc + gd) + u.y * u.z * (ga - gc - ge + gg)
           + u.z * u.x * (ga - gb - ge + gf) + u.x * u.y * u.z * (-ga + gb + gc - gd + ge - gf - gg + gh)
           + du * (vec3f(k1, k2, k3) + u.yzx * vec3f(k4, k5, k6) + u.zxy * vec3f(k6, k4, k5)
                   + u.yzx * u.zxy * k7);
  return vec4f(value, grad);
}
`
);
const CURLRAUSCHEN = (
  /* wgsl */
  `
// Divergenzfreies Rauschfeld auf der Kugel: v = p × ∇ψ (ψ = FBM-Rauschen als Stromfunktion).
fn curlOnSphere(p: vec3f, freq: f32, t: f32, octaves: i32) -> vec3f {
  var g = vec3f(0.0);
  var amp = 1.0;
  var fr = freq;
  for (var o = 0; o < octaves; o++) {
    let off = vec3f(f32(o) * 17.3, t * (1.0 + 0.37 * f32(o)), f32(o) * -9.1);
    g += noised(p * fr + off).yzw * amp * fr / freq;
    amp *= 0.5;
    fr *= 2.03;
  }
  return cross(p, g);
}
`
);
const STUERME = (
  /* wgsl */
  `
fn stormW(i: u32) -> f32 { return S.stormWeight[i / 4u][i % 4u]; }

// Drehfeld der angetriebenen Stürme: Rotation um das Zentrum, Gauß-Profil.
fn stormFlow(p: vec3f) -> vec3f {
  var v = vec3f(0.0);
  let n = u32(S.stormCount);
  for (var i = 0u; i < min(n, MAX_STORMS); i++) {
    let c = S.storms[i].xyz;
    let r = S.storms[i].w;
    let d = acos(clamp(dot(c, p), -1.0, 1.0));
    let x = d / r;
    // Geschwindigkeit ~ x·exp(−x²): null im Kern, Maximum am Rand, dann Abfall.
    let prof = x * exp(-x * x) * 2.33;
    v += cross(c, p) / max(sin(d), 1e-4) * prof * S.stormInfo[i].x * stormW(i);
  }
  return v * S.stormStrength;
}

// scale: Maskenradius relativ zum Sturmradius
fn stormMask(p: vec3f, scale: f32) -> vec4f {
  var tint = vec3f(0.0);
  var w = 0.0;
  let n = u32(S.stormCount);
  for (var i = 0u; i < min(n, MAX_STORMS); i++) {
    let c = S.storms[i].xyz;
    let r = S.storms[i].w;
    let d = acos(clamp(dot(c, p), -1.0, 1.0));
    let m = exp(-pow(d / (r * scale), 2.0)) * stormW(i);
    tint += S.stormInfo[i].yzw * m;
    w += m;
  }
  return vec4f(tint / max(w, 1e-4), min(w, 1.0));
}
`
);
const FLUID_BASIS = (
  /* wgsl */
  `
// Stable Fluids (Stam 1999) auf der Kugel.
// Ablauf pro Schritt: advect -> curl -> zonalClear/zonalSum -> forces -> divergence -> jacobi×K -> project.
//
// Ableitungen: Nachbarn sind die echten Nachbarzellen des Würfelgitters. Ihre Richtungen
// kommen aus der Flächenparametrisierung (auch über die Flächenkante hinaus, dann landet
// die Abtastung nahtlos auf der Nachbarfläche). Weil die Zellen des Würfelgitters nicht
// gleich groß und nicht rechtwinklig sind, wird der Gradient aus einem 2×2-System mit den
// tatsächlichen Abstandsvektoren gelöst. Der Laplace-Operator für den Druck ist kompakt
// (direkte Nachbarn, wie in GPU Gems 38) und dämpft dadurch Zickzack-Moden in Gittergröße.

@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var srcA: texture_cube<f32>;
@group(0) @binding(3) var srcB: texture_cube<f32>;
@group(0) @binding(4) var dst: texture_storage_2d_array<rgba16float, write>;
// Breitenkreis-Mittel des Ostwinds: [2·i] = Summe, [2·i+1] = Gewicht, Festkomma.
@group(0) @binding(5) var<storage, read_write> zonal: array<atomic<i32>>;

const ZBINS = 128u;
const ZSCALE = 10000.0;

// Gleiche Felder als 2D-Array, für die nahtlos exakte Abtastung.
@group(0) @binding(6) var arrA: texture_2d_array<f32>;
@group(0) @binding(7) var arrB: texture_2d_array<f32>;
// SEAMLESS = true: an Würfelkanten die vier Nachbartexel einzeln holen (sampleCube in common.wgsl).
// Nötig nur auf Grafikkarten, deren Cubemap-Abtastung nicht nahtlos filtert; der Selbsttest
// im Abschnitt „Diagnose“ misst das. Sonst schnelle Hardware-Abtastung.
override SEAMLESS: bool = false;
fn A(d: vec3f) -> vec4f {
  if (SEAMLESS) { return sampleCube(arrA, samp, d); }
  return textureSampleLevel(srcA, samp, d, 0.0);
}
fn B(d: vec3f) -> vec4f {
  if (SEAMLESS) { return sampleCube(arrB, samp, d); }
  return textureSampleLevel(srcB, samp, d, 0.0);
}

fn outside(id: vec3u) -> bool { return f32(id.x) >= S.velN || f32(id.y) >= S.velN; }

fn put(id: vec3u, v: vec4f) { textureStore(dst, id.xy, id.z, v); }

fn safe(v: vec3f) -> vec3f {
  // NaN/Inf-Schutz und Obergrenze für die Geschwindigkeit (rad/s).
  if (any(v != v) || any(abs(v) > vec3f(1e4))) { return vec3f(0.0); }
  let l = length(v);
  return select(v, v * (1.5 / l), l > 1.5);
}

// Zelle mit ihren vier Gitternachbarn und einer lokalen Orthonormalbasis.
struct Cell {
  p: vec3f,
  pE: vec3f, pW: vec3f, pN: vec3f, pS: vec3f,
  e1: vec3f, e2: vec3f,
  inv: mat2x2f,     // bildet (fE−fW, fN−fS) auf den Gradienten (in e1/e2) ab
  ax: f32, ay: f32, // 1/Abstand² für den Laplace-Operator
  size: f32,        // mittlere Zellgröße (rad)
};

fn cell(id: vec3u) -> Cell {
  let n = S.velN;
  let st = (vec2f(id.xy) + 0.5) / n;
  let d = 1.0 / n;
  var c: Cell;
  c.p = faceDir(id.z, st);
  c.pE = faceDir(id.z, st + vec2f(d, 0.0));
  c.pW = faceDir(id.z, st - vec2f(d, 0.0));
  c.pN = faceDir(id.z, st + vec2f(0.0, d));
  c.pS = faceDir(id.z, st - vec2f(0.0, d));
  let dA = c.pE - c.pW;
  let dB = c.pN - c.pS;
  c.e1 = normalize(tangent(c.p, dA));
  c.e2 = cross(c.p, c.e1);
  // Zeilen: dA und dB in der lokalen Basis. Gradient g erfüllt M·g = (fE−fW, fN−fS).
  let a = dot(dA, c.e1); let b = dot(dA, c.e2);
  let cc = dot(dB, c.e1); let dd = dot(dB, c.e2);
  let det = a * dd - b * cc;
  // Inverse von [[a, b], [cc, dd]] (WGSL-Matrizen sind spaltenweise).
  c.inv = mat2x2f(vec2f(dd, -cc), vec2f(-b, a)) * (1.0 / det);
  let hx = length(dA) * 0.5;
  let hy = length(dB) * 0.5;
  c.ax = 1.0 / (hx * hx);
  c.ay = 1.0 / (hy * hy);
  c.size = 0.5 * (hx + hy);
  return c;
}

fn grad2(c: Cell, dfA: f32, dfB: f32) -> vec2f { return c.inv * vec2f(dfA, dfB); }
`
);
const ANFANGSWIND = (
  /* wgsl */
  `
@compute @workgroup_size(8, 8, 1)
fn initVel(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let p = cell(id).p;
  var v = east(p) * jetAt(latitude(p)) + curlOnSphere(p, 3.0, S.seed, 3) * 0.01;
  // Stürme als Anfangswirbel einsetzen. Danach leben sie nur noch von der Physik
  // (außer "Stürme festhalten" ist aufgedreht).
  v = mix(v, stormFlow(p), stormMask(p, 1.1).w);
  put(id, vec4f(tangent(p, v), 0.0));
}

@compute @workgroup_size(8, 8, 1)
fn clear(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  put(id, vec4f(0.0));
}
`
);
const ADVEKTION = (
  /* wgsl */
  `
// Semi-Lagrange-Advektion, optional mit BFECC-Korrektur (wie im mofu-Artikel, nur in 3D).
@compute @workgroup_size(8, 8, 1)
fn advect(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let p = cell(id).p;
  let dt = S.dt;
  let u0 = A(p).xyz;
  var src = stepOn(p, -u0 * dt);
  src = hook_bfecc_wind(p, src, dt);
  let v = A(src).xyz;
  // Paralleltransport: in die Tangentialebene bei p projizieren, Betrag erhalten.
  var vt = tangent(p, v);
  vt *= length(v) / max(length(vt), 1e-6);
  put(id, vec4f(safe(vt), 0.0));
}
`
);
const WIRBELSTAERKE = (
  /* wgsl */
  `
// Wirbelstärke ζ = ∂v/∂x − ∂u/∂y (Normalkomponente der Rotation) -> x
@compute @workgroup_size(8, 8, 1)
fn curl(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = cell(id);
  let dA = A(c.pE).xyz - A(c.pW).xyz;
  let dB = A(c.pN).xyz - A(c.pS).xyz;
  let g1 = grad2(c, dot(dA, c.e1), dot(dB, c.e1));   // ∇u₁
  let g2 = grad2(c, dot(dA, c.e2), dot(dB, c.e2));   // ∇u₂
  put(id, vec4f(g2.x - g1.y, 0.0, 0.0, 0.0));
}
`
);
const KRAEFTE = (
  /* wgsl */
  `
@compute @workgroup_size(8, 8, 1)
fn forces(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = cell(id);
  let p = c.p;
  let dt = S.dt;
  var u = A(p).xyz;
  u = hook_jets(u, p, dt);
  u = hook_coriolis(u, p, dt);
  u = hook_sturmantrieb(u, p, dt);
  u = hook_turbulenz(u, p, dt);
  u = hook_wirbelverstaerkung(u, c, p, dt);
  u = hook_reibung(u, dt);
  put(id, vec4f(safe(tangent(p, u)), 0.0));
}
`
);
const DRUCK = (
  /* wgsl */
  `
// Divergenz ∇·u -> x
@compute @workgroup_size(8, 8, 1)
fn divergence(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = cell(id);
  let dA = A(c.pE).xyz - A(c.pW).xyz;
  let dB = A(c.pN).xyz - A(c.pS).xyz;
  let g1 = grad2(c, dot(dA, c.e1), dot(dB, c.e1));
  let g2 = grad2(c, dot(dA, c.e2), dot(dB, c.e2));
  put(id, vec4f(g1.x + g2.y, 0.0, 0.0, 0.0));
}

// Jacobi-Schritt für ∇²p = ∇·u mit kompaktem 5-Punkt-Stern. A = Druck, B = Divergenz.
@compute @workgroup_size(8, 8, 1)
fn jacobi(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = cell(id);
  let s = c.ax * (A(c.pE).x + A(c.pW).x) + c.ay * (A(c.pN).x + A(c.pS).x);
  let pr = (s - B(c.p).x) / (2.0 * (c.ax + c.ay));
  put(id, vec4f(pr, 0.0, 0.0, 0.0));
}

// Druckgradient abziehen -> divergenzfreier Wind. A = Geschwindigkeit, B = Druck.
@compute @workgroup_size(8, 8, 1)
fn project(@builtin(global_invocation_id) id: vec3u) {
  if (outside(id)) { return; }
  let c = cell(id);
  let g = grad2(c, B(c.pE).x - B(c.pW).x, B(c.pN).x - B(c.pS).x);
  let u = A(c.p).xyz - (c.e1 * g.x + c.e2 * g.y);
  put(id, vec4f(safe(tangent(c.p, u)), 0.0));
}
`
);
const JETS = (
  /* wgsl */
  `
// ---------- Breitenkreis-Mittel des Ostwinds ----------

@compute @workgroup_size(64, 1, 1)
fn zonalClear(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < ZBINS * 2u) { atomicStore(&zonal[id.x], 0); }
}

fn zbin(p: vec3f) -> u32 { return min(u32((latitude(p) / PI + 0.5) * f32(ZBINS)), ZBINS - 1u); }

var<workgroup> wsum: array<atomic<i32>, 256>;

// Erst je Arbeitsgruppe im schnellen Gruppenspeicher summieren, dann nur die belegten
// Bänder in den globalen Puffer: ~64× weniger konkurrierende globale Atomics.
@compute @workgroup_size(8, 8, 1)
fn zonalSum(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) li: u32) {
  for (var k = li; k < ZBINS * 2u; k += 64u) { atomicStore(&wsum[k], 0); }
  workgroupBarrier();
  if (!outside(id)) {
    let c = cell(id);
    let u = A(c.p).xyz;
    // Gewicht = Zellfläche, damit kleine Zellen an Würfelkanten nicht überzählen.
    let w = c.size * c.size * S.velN * S.velN;
    let b = zbin(c.p);
    atomicAdd(&wsum[2u * b], i32(dot(u, east(c.p)) * w * ZSCALE));
    atomicAdd(&wsum[2u * b + 1u], i32(w * 1000.0));
  }
  workgroupBarrier();
  for (var k = li; k < ZBINS * 2u; k += 64u) {
    let v = atomicLoad(&wsum[k]);
    if (v != 0) { atomicAdd(&zonal[k], v); }
  }
}

fn zonalMean(p: vec3f) -> f32 {
  // Linear zwischen den Nachbarbändern interpolieren, sonst entstehen Stufen.
  let x = (latitude(p) / PI + 0.5) * f32(ZBINS) - 0.5;
  let i0 = u32(clamp(floor(x), 0.0, f32(ZBINS - 1u)));
  let i1 = min(i0 + 1u, ZBINS - 1u);
  let m0 = f32(atomicLoad(&zonal[2u * i0])) / ZSCALE / max(f32(atomicLoad(&zonal[2u * i0 + 1u])) / 1000.0, 1e-6);
  let m1 = f32(atomicLoad(&zonal[2u * i1])) / ZSCALE / max(f32(atomicLoad(&zonal[2u * i1 + 1u])) / 1000.0, 1e-6);
  return mix(m0, m1, clamp(x - floor(x), 0.0, 1.0));
}
fn hook_jets(u0: vec3f, p: vec3f, dt: f32) -> vec3f {
  var u = u0;
  // Jets: nur das Breitenkreis-Mittel wird zum gemessenen Profil gezogen.
  // Wirbel (Abweichungen vom Mittel) bleiben unberührt und können wachsen.
  let e = east(p);
  u += e * (jetAt(latitude(p)) - zonalMean(p)) * min(S.jetRelax * dt, 1.0);
  return u;
}
`
);
const JETS_AUS = (
  /* wgsl */
  `
fn hook_jets(u0: vec3f, p: vec3f, dt: f32) -> vec3f { return u0; }
`
);
const CORIOLIS = (
  /* wgsl */
  `
fn hook_coriolis(u0: vec3f, p: vec3f, dt: f32) -> vec3f {
  var u = u0;
  // Coriolis: Drehung des Windvektors um die Flächennormale, f = 2Ω·sin(Breite).
  let a = -2.0 * S.omega * p.y * dt;
  u = u * cos(a) + cross(p, u) * sin(a);
  return u;
}
`
);
const CORIOLIS_AUS = (
  /* wgsl */
  `
fn hook_coriolis(u0: vec3f, p: vec3f, dt: f32) -> vec3f { return u0; }
`
);
const STURMANTRIEB = (
  /* wgsl */
  `
fn hook_sturmantrieb(u0: vec3f, p: vec3f, dt: f32) -> vec3f {
  var u = u0;
  // Stürme: Windfeld im Sturmgebiet zum Drehprofil ziehen.
  let sf = stormFlow(p);
  let sw = stormMask(p, 1.1).w;
  u += (sf - u) * clamp(sw * 2.0 * dt, 0.0, 1.0);
  return u;
}
`
);
const STURMANTRIEB_AUS = (
  /* wgsl */
  `
fn hook_sturmantrieb(u0: vec3f, p: vec3f, dt: f32) -> vec3f { return u0; }
`
);
const TURBULENZ = (
  /* wgsl */
  `
fn hook_turbulenz(u0: vec3f, p: vec3f, dt: f32) -> vec3f {
  var u = u0;
  // Langsam wandernde Anregung: stößt Instabilitäten an. Die Reibung begrenzt die Energie.
  u += curlOnSphere(p, S.turbScale, S.time * 0.3 + S.seed, 2) * S.turbulence * dt;
  return u;
}
`
);
const TURBULENZ_AUS = (
  /* wgsl */
  `
fn hook_turbulenz(u0: vec3f, p: vec3f, dt: f32) -> vec3f { return u0; }
`
);
const WIRBELVERSTAERKUNG = (
  /* wgsl */
  `
fn hook_wirbelverstaerkung(u0: vec3f, c: Cell, p: vec3f, dt: f32) -> vec3f {
  var u = u0;
  // Vorticity Confinement (Fedkiw 2001): f = ε·Δx·(N × ω), N = ∇|ω| / |∇|ω||
  if (S.confinement > 0.0) {
    let g = grad2(c, abs(B(c.pE).x) - abs(B(c.pW).x), abs(B(c.pN).x) - abs(B(c.pS).x));
    let gl = length(g);
    if (gl > 1e-6) {
      let nvec = (c.e1 * g.x + c.e2 * g.y) / gl;
      u += cross(nvec, p) * B(p).x * S.confinement * c.size * dt;
    }
  }
  return u;
}
`
);
const WIRBELVERSTAERKUNG_AUS = (
  /* wgsl */
  `
fn hook_wirbelverstaerkung(u0: vec3f, c: Cell, p: vec3f, dt: f32) -> vec3f { return u0; }
`
);
const REIBUNG = (
  /* wgsl */
  `
fn hook_reibung(u0: vec3f, dt: f32) -> vec3f {
  var u = u0;
  u /= 1.0 + S.drag * dt;
  return u;
}
`
);
const REIBUNG_AUS = (
  /* wgsl */
  `
fn hook_reibung(u0: vec3f, dt: f32) -> vec3f { return u0; }
`
);
const BFECC = (
  /* wgsl */
  `
fn hook_bfecc_wind(p: vec3f, src0: vec3f, dt: f32) -> vec3f {
  var src = src0;
  if (S.bfecc > 0.5) {
    let u1 = A(src).xyz;
    let back = stepOn(src, u1 * dt);
    let p3 = normalize(p - (back - p) * 0.5);
    let u2 = A(p3).xyz;
    src = stepOn(p3, -u2 * dt);
  }
  return src;
}
fn hook_bfecc_farbe(p: vec3f, src0: vec3f, dt: f32) -> vec3f {
  var src = src0;
  if (S.bfecc > 0.5) {
    let u1 = B(src).xyz;
    let back = stepOn(src, u1 * dt);
    let p3 = normalize(p - (back - p) * 0.5);
    let u2 = B(p3).xyz;
    src = stepOn(p3, -u2 * dt);
  }
  return src;
}
`
);
const BFECC_AUS = (
  /* wgsl */
  `
fn hook_bfecc_wind(p: vec3f, src0: vec3f, dt: f32) -> vec3f { return src0; }
fn hook_bfecc_farbe(p: vec3f, src0: vec3f, dt: f32) -> vec3f { return src0; }
`
);
const TRACER_BASIS = (
  /* wgsl */
  `
// Sichtbare Wolkenfelder: Farbstoff-Advektion, Curl-Noise-Flussfeld und Partikel.

@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var srcA: texture_cube<f32>;
@group(0) @binding(3) var srcB: texture_cube<f32>;
@group(0) @binding(4) var dst: texture_storage_2d_array<rgba16float, write>;

struct Particle {
  pos: vec4f,   // xyz Richtung auf der Kugel, w Alter
  info: vec4f,  // x Lebensdauer, yzw Farbe
};
@group(0) @binding(5) var<storage, read_write> parts: array<Particle>;

// Gleiche Felder als 2D-Array, für die nahtlos exakte Abtastung.
@group(0) @binding(6) var arrA: texture_2d_array<f32>;
@group(0) @binding(7) var arrB: texture_2d_array<f32>;
// SEAMLESS = true: an Würfelkanten die vier Nachbartexel einzeln holen (sampleCube in common.wgsl).
// Nötig nur auf Grafikkarten, deren Cubemap-Abtastung nicht nahtlos filtert; der Selbsttest
// im Abschnitt „Diagnose“ misst das. Sonst schnelle Hardware-Abtastung.
override SEAMLESS: bool = false;
fn A(d: vec3f) -> vec4f {
  if (SEAMLESS) { return sampleCube(arrA, samp, d); }
  return textureSampleLevel(srcA, samp, d, 0.0);
}
fn B(d: vec3f) -> vec4f {
  if (SEAMLESS) { return sampleCube(arrB, samp, d); }
  return textureSampleLevel(srcB, samp, d, 0.0);
}

fn texDir(id: vec3u, n: f32) -> vec3f { return faceDir(id.z, (vec2f(id.xy) + 0.5) / n); }

// Pflege-Ziel (farbstoff.ts pflegeZiel, jeden Schritt neu): x = Band-Mäander-Rauschen.
// Glattes Gradientenrauschen (Gitterabstand 1/4 auf der Einheitskugel, bei 768/8 ~15 Ziel-Texel je Zelle), daher auf
// Farbstoff-Auflösung/8 bilinear abtastbar (gemessen 26.11.: Bild gleich, s. Bericht Teilauftrag 2); nicht nahtlos gefiltert, an Würfelkanten höchstens ein halbes Ziel-Texel Versatz.
@group(0) @binding(8) var zielTex: texture_cube<f32>;
fn Z(d: vec3f) -> vec4f { return textureSampleLevel(zielTex, samp, d, 0.0); }
// Bandfarbe (hook_streifen) über der Breite als Tabelle: 4096 Einträge auf [-LUT_L, LUT_L]; Rand LUT_L = π/2 + 0,25
// deckt den größten Mäander-Versatz ab (bandWobble ≤ 6 im Menü · 0,04 = 0,24).
@group(0) @binding(9) var lutTex: texture_2d_array<f32>;
const LUT_N = 4096.0;
const LUT_L = 1.82079632679;
fn bandLutAt(lat: f32) -> vec3f { return textureSampleLevel(lutTex, samp, vec2f((lat + LUT_L) / (2.0 * LUT_L), 0.5), 0, 0.0).rgb; }
`
);
const FARBSTOFF = (
  /* wgsl */
  `
// Bänder mit mäandernden Rändern: die Breite wird leicht verrauscht, bevor die
// Bandfarbe nachgeschlagen wird.
fn bandRausch(p: vec3f) -> f32 { return noised(p * 4.0 + vec3f(S.seed, S.time * 0.01, 0.0)).x; }
fn bandTarget(p: vec3f) -> vec3f {
  let lat = latitude(p) + bandRausch(p) * S.bandWobble * 0.04;
  return hook_streifen(lat);
}
// Dasselbe aus dem Pflege-Ziel z = Z(p) und der Bandfarben-Tabelle: statt 3 Rauschberechnungen zwei Abtastungen.
fn bandTargetZ(p: vec3f, z: vec4f) -> vec3f { return bandLutAt(latitude(p) + z.x * S.bandWobble * 0.04); }

fn relaxColor(p: vec3f, c0: vec3f) -> vec3f {
  let dt = S.dt;
  let z = Z(p);
  var c = hook_bandrueck(c0, p, z, dt);
  c = hook_sturmfarbe(c, p, dt);
  c = hook_konvektion(c, p, z, dt);
  return c;
}

// Pflege-Ziel neu schreiben (Auflösung = Zielfeld, sim.ts step): das Mäander-Rauschen von bandTarget.
@compute @workgroup_size(8, 8, 1)
fn pflegeZiel(@builtin(global_invocation_id) id: vec3u) {
  let n = textureDimensions(dst).x;
  if (id.x >= n || id.y >= n) { return; }
  let p = texDir(id, f32(n));
  textureStore(dst, id.xy, id.z, vec4f(bandRausch(p), 0.0, 0.0, 1.0));
}

// Bandfarben-Tabelle: Eintrag i liegt in der Texelmitte (i + 0,5) / LUT_N, wie bandLutAt abtastet.
@compute @workgroup_size(64, 1, 1)
fn bandLut(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= LUT_N) { return; }
  let lat = ((f32(id.x) + 0.5) / LUT_N * 2.0 - 1.0) * LUT_L;
  textureStore(dst, vec2u(id.x, 0u), 0u, vec4f(hook_streifen(lat), 1.0));
}

@compute @workgroup_size(8, 8, 1)
fn initDye(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= S.dyeN || f32(id.y) >= S.dyeN) { return; }
  let p = texDir(id, S.dyeN);
  if (S.mode.x > 0.5) { textureStore(dst, id.xy, id.z, vec4f(bandTarget(p), 1.0)); return; }
  let sm = stormMask(p, 0.55);
  textureStore(dst, id.xy, id.z, vec4f(mix(bandTarget(p), sm.rgb, sm.w), 1.0));
}

// Farbstoff mit dem Wind (B) mitführen, A = Farbstoff.
@compute @workgroup_size(8, 8, 1)
fn advectDye(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= S.dyeN || f32(id.y) >= S.dyeN) { return; }
  let p = texDir(id, S.dyeN);
  let dt = S.dt;
  let u0 = B(p).xyz;
  var src = stepOn(p, -u0 * dt);
  src = hook_bfecc_farbe(p, src, dt);
  var c = A(src).rgb;
  if (any(c != c)) { c = bandTarget(p); }
  textureStore(dst, id.xy, id.z, vec4f(relaxColor(p, c), 1.0));
}
`
);
const FEINSTREIFEN = (
  /* wgsl */
  `
fn hook_streifen(lat: f32) -> vec3f {
  // Feine Streifen innerhalb der Bänder: ohne feine Farbunterschiede kann die Strömung
  // keine sichtbaren Filamente ziehen (ein gedehnter glatter Verlauf bleibt glatt).
  if (S.fineStripes <= 0.0) { return bandAt(lat); }   // spart 2 Rauschberechnungen pro Texel
  let fine = noised(vec3f(lat * 45.0, S.seed * 7.0, 0.5)).x + 0.6 * noised(vec3f(lat * 110.0, S.seed * 3.0, 2.5)).x;
  return bandAt(lat) * (1.0 + fine * S.fineStripes * 0.6);
}
`
);
const FEINSTREIFEN_AUS = (
  /* wgsl */
  `
fn hook_streifen(lat: f32) -> vec3f { return bandAt(lat); }
`
);
const KONVEKTION = (
  /* wgsl */
  `
fn konvRausch(p: vec3f) -> f32 { return noised(p * 13.0 + vec3f(S.seed * 3.1, 0.0, S.time * 0.04)).x; }
// Direkt gerechnet, nicht aus dem Pflege-Ziel: bilinear aus Farbstoff-Auflösung/4 wurden die Türme nach 900 Schritten
// sichtbar schwächer (Lupe 26.11.), weil smoothstep(0,5; 0,66) den Interpolationsfehler des Rauschens ~9-fach verstärkt.
fn convectionSpot(p: vec3f, n: f32) -> f32 {
  // Aufsteigende Wolkentürme vor allem in niedrigen und mittleren Breiten.
  return smoothstep(0.5, 0.66, n) * smoothstep(1.15, 0.8, abs(latitude(p)));
}
fn hook_konvektion(c0: vec3f, p: vec3f, z: vec4f, dt: f32) -> vec3f {
  return mix(c0, S.cloud.rgb, (1.0 - exp(-S.convection * dt)) * convectionSpot(p, konvRausch(p)));
}
`
);
const KONVEKTION_AUS = (
  /* wgsl */
  `
fn konvRausch(p: vec3f) -> f32 { return 0.0; }
fn hook_konvektion(c0: vec3f, p: vec3f, z: vec4f, dt: f32) -> vec3f { return c0; }
`
);
const STURMFARBE = (
  /* wgsl */
  `
// stormMask (stuerme.ts) nur für die Farbe, ohne den Gauß-Rand: ab d = 4·r·scale ist exp(−16) ≈ 1,1e-7, auch über 900 Schritte
// aufsummiert unter der Auflösung von rgba16float (10 Bit Mantisse, IEEE 754 binary16: relativ 2^-11 ≈ 4,9e-4); dort weder acos
// noch exp. dot(c, p) = cos d. Gemessen 26.11. (900 Schritte, gegen vorher): PSNR 72 dB, größte Abweichung 1/255.
// Nur hier, nicht im Windantrieb: dort würde jede Abweichung von der Strömung chaotisch verstärkt (Messung 26.11.: PSNR 31 dB).
fn stormMaskFarbe(p: vec3f, scale: f32) -> vec4f {
  var tint = vec3f(0.0);
  var w = 0.0;
  let n = u32(S.stormCount);
  for (var i = 0u; i < min(n, MAX_STORMS); i++) {
    let c = S.storms[i].xyz;
    let r = S.storms[i].w;
    let cosD = dot(c, p);
    if (cosD < cos(min(4.0 * r * scale, PI))) { continue; }
    let d = acos(clamp(cosD, -1.0, 1.0));
    let m = exp(-pow(d / (r * scale), 2.0)) * stormW(i);
    tint += S.stormInfo[i].yzw * m;
    w += m;
  }
  return vec4f(tint / max(w, 1e-4), min(w, 1.0));
}
fn hook_sturmfarbe(c0: vec3f, p: vec3f, dt: f32) -> vec3f {
  let sm = stormMaskFarbe(p, 0.55);
  return mix(c0, sm.rgb, (1.0 - exp(-S.stormTint * dt)) * sm.w);
}
`
);
const STURMFARBE_AUS = (
  /* wgsl */
  `
fn hook_sturmfarbe(c0: vec3f, p: vec3f, dt: f32) -> vec3f { return c0; }
`
);
const BANDRUECK = (
  /* wgsl */
  `
fn hook_bandrueck(c0: vec3f, p: vec3f, z: vec4f, dt: f32) -> vec3f {
  return mix(c0, bandTargetZ(p, z), 1.0 - exp(-S.bandRelax * dt));
}
`
);
const BANDRUECK_AUS = (
  /* wgsl */
  `
fn hook_bandrueck(c0: vec3f, p: vec3f, z: vec4f, dt: f32) -> vec3f { return c0; }
`
);
const CURLFLUSS = (
  /* wgsl */
  `
// Wirbel nach dem Rezept von Gaseous Giganticus: zufällig verteilt, aber nur dort, wo die
// Jets schwach sind (sonst zerreißt die Scherung sie sofort). Drehsinn wie die lokale Scherung,
// Drehprofil ω(d) = ω₀·sin(π·d/r) innerhalb des Radius.
fn curlVortices(p: vec3f) -> vec3f {
  var v = vec3f(0.0);
  let n = u32(S.vortexCount);
  let peak = max(abs(S.jetStrength), 1e-5);
  for (var i = 0u; i < n; i++) {
    let r4 = rand4(i + 17u, u32(S.seed * 1000.0) + 991u);
    let z = r4.x * 1.7 - 0.85;                     // nicht direkt an den Polen
    let phi = r4.y * 2.0 * PI;
    let s = sqrt(1.0 - z * z);
    let c = vec3f(s * cos(phi), z, s * sin(phi));
    let lat = asin(z);
    if (abs(jetAt(lat)) > 0.35 * peak) { continue; }
    let rad = 0.025 + r4.z * 0.05;
    let d = acos(clamp(dot(c, p), -1.0, 1.0));
    if (d >= rad) { continue; }
    // Hintergrund-Wirbelstärke ζ ≈ −∂U/∂φ: Wirbel mit gleichem Vorzeichen überleben in der Scherung.
    let shear = jetAt(lat + 0.01) - jetAt(lat - 0.01);
    let sgn = select(1.0, -1.0, shear > 0.0);
    // Drehtempo aus der Strudel-Stärke (S.mode.y), nicht aus der Jet-Geschwindigkeit
    let omega = sin(PI * d / rad) * S.vortexStrength * S.mode.y / rad * (0.6 + 0.8 * r4.w);
    v += cross(c, p) / max(sin(d), 1e-4) * omega * d * sgn;
  }
  return v;
}

// Flussfeld für den Curl-Noise-Modus: Jets + Curl-Noise + Wirbel + Stürme.
@compute @workgroup_size(8, 8, 1)
fn flowField(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= S.flowN || f32(id.y) >= S.flowN) { return; }
  let p = texDir(id, S.flowN);
  var v = east(p) * jetAt(latitude(p));
  v += curlOnSphere(p, S.curlFreq, S.time * S.curlSpeed + S.seed, i32(S.curlOctaves)) * S.curlStrength;
  v += curlVortices(p);
  v += stormFlow(p);
  textureStore(dst, id.xy, id.z, vec4f(tangent(p, v), 0.0));
}
`
);
const PARTIKEL = (
  /* wgsl */
  `
// Geburtsort: gleichverteilt auf der Kugel, oder (Anteil S.view.w) in der Kappe um die
// Blickrichtung. So landet die Rechenarbeit dort, wo die Kamera hinschaut.
fn spawnPos(r: vec4f) -> vec3f {
  let inView = fract(r.w * 57.3) < S.view.w;
  let cmin = select(-1.0, 0.1, inView);           // Kappe bis ~84° um die Blickrichtung
  let z = 1.0 - r.x * (1.0 - cmin);
  let phi = r.y * 2.0 * PI;
  let s = sqrt(max(0.0, 1.0 - z * z));
  if (!inView) { return vec3f(s * cos(phi), z, s * sin(phi)); }
  let ax = normalize(S.view.xyz);
  let tb = tangentBasis(ax);
  return normalize(ax * z + (tb[0] * cos(phi) + tb[1] * sin(phi)) * s);
}

fn spawn(i: u32, stagger: bool) -> Particle {
  let r = rand4(i, u32(S.frame) * 747796405u + u32(S.seed * 1000.0));
  let p = spawnPos(r);
  var col: vec3f;
  if (S.mode.x > 0.5) {
    // Partikel-Schiene (jasper-r): Farbe nur aus dem Breitenverlauf, keine Sturm- oder Konvektionsfarbe.
    let w = noised(p * 4.0 + vec3f(S.seed, 0.0, 0.0)).x;
    col = bandAt(latitude(p) + w * S.bandWobble * 0.04) * (0.9 + 0.2 * fract(r.w * 13.1));
  } else {
    col = bandTarget(p) * (0.9 + 0.2 * r.w);
    let sm = stormMask(p, 0.55);
    col = mix(col, sm.rgb, sm.w * clamp(S.stormTint * 0.5, 0.0, 1.0));
    if (fract(r.w * 97.0) < S.convection * 0.003) { col = S.cloud.rgb; }
  }
  let life = S.lifetime * (0.5 + r.z);
  var age = 0.0;
  if (stagger) { age = fract(r.z * 31.7) * life; }
  return Particle(vec4f(p, age), vec4f(life, col));
}

// Partikel bewegen und in die Farbtextur mischen (Verfahren nach jasper-r).
// A = Farbstoff vorher, B = Flussfeld, dst = Farbstoff nachher (vorher per Kopie befüllt).
@compute @workgroup_size(64, 1, 1)
fn moveParticles(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x + gid.y * 65535u * 64u;
  if (f32(i) >= S.particleCount) { return; }
  var pt = parts[i];
  if (pt.info.x <= 0.0) {
    pt = spawn(i, true);
  } else if (pt.pos.w >= pt.info.x && S.lifetime < 60.0) {
    pt = spawn(i, false);
  } else {
    let dt = S.dt;
    var p = pt.pos.xyz;
    let v1 = B(p).xyz;
    let mid = stepOn(p, v1 * dt * 0.5);
    let v2 = B(mid).xyz;
    p = stepOn(p, v2 * dt);
    pt.pos = vec4f(p, pt.pos.w + dt);
  }
  parts[i] = pt;

  let life = max(pt.info.x, 1e-3);
  // Ab Lebensdauer 60 leben Partikel ewig (wie bei Gaseous Giganticus): nur einblenden, nie ausblenden.
  var fade = sin(PI * clamp(pt.pos.w / life, 0.0, 1.0));
  if (S.lifetime >= 60.0) { fade = min(pt.pos.w / 2.0, 1.0); }
  let a = S.opacity * fade;
  let t = dirToTexel(pt.pos.xyz, u32(S.dyeN));
  let old = A(pt.pos.xyz).rgb;
  textureStore(dst, t.xy, t.z, vec4f(mix(old, pt.info.yzw, a), 1.0));
}
`
);
const PARTIKEL_WEICH = (
  /* wgsl */
  `
// Weichzeichnen und zur Bandfarbe zurückblenden. A = Farbstoff nach Partikeln.
@compute @workgroup_size(8, 8, 1)
fn blurRelax(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= S.dyeN || f32(id.y) >= S.dyeN) { return; }
  let p = texDir(id, S.dyeN);
  let tb = tangentBasis(p);
  let h = 1.6 / S.dyeN;
  let c = A(p).rgb;
  let avg = (A(stepOn(p, tb[0] * h)).rgb + A(stepOn(p, -tb[0] * h)).rgb
           + A(stepOn(p, tb[1] * h)).rgb + A(stepOn(p, -tb[1] * h)).rgb) * 0.25;
  let blurred = mix(c, avg, S.blur);
  textureStore(dst, id.xy, id.z, vec4f(relaxColor(p, blurred), 1.0));
}
`
);
const PARTIKEL_VERBLASSEN = (
  /* wgsl */
  `
// Partikel-Schiene (jasper-r): weichzeichnen und langsam zu EINER Mittelfarbe verblassen.
// Keine Rückstellung zur Bandfarbe, keine Sturmfarbe: alle Struktur kommt von den Partikeln.
@compute @workgroup_size(8, 8, 1)
fn blurFade(@builtin(global_invocation_id) id: vec3u) {
  if (f32(id.x) >= S.dyeN || f32(id.y) >= S.dyeN) { return; }
  let p = texDir(id, S.dyeN);
  let tb = tangentBasis(p);
  let h = 1.6 / S.dyeN;
  let c = A(p).rgb;
  let avg = (A(stepOn(p, tb[0] * h)).rgb + A(stepOn(p, -tb[0] * h)).rgb
           + A(stepOn(p, tb[1] * h)).rgb + A(stepOn(p, -tb[1] * h)).rgb) * 0.25;
  let blurred = mix(c, avg, S.blur);
  textureStore(dst, id.xy, id.z, vec4f(mix(blurred, S.centre.rgb, 1.0 - exp(-S.centre.w * S.dt)), 1.0));
}
`
);
const COMMON = STRUKTUR + WUERFEL + TABELLEN + RAUSCHEN + CURLRAUSCHEN + STUERME;
function varianten(S2) {
  const eddy = 0.06 * S2.eddyStrength;
  const fluid = S2.flow === "fluid";
  return {
    fluid,
    jets: fluid && S2.jetRelax > 0,
    coriolis: fluid && S2.omega !== 0,
    sturm: fluid && (S2.storms || S2.stormSpawn > 0),
    // ohne Stürme ist der Antrieb wirkungslos (Gewicht 0)
    turbulenz: fluid && S2.turbulence * eddy * 0.05 > 0,
    wirbelv: fluid && S2.confinement > 0,
    reibung: fluid && S2.drag > 0,
    bfecc: !!S2.bfecc,
    streifen: S2.fineStripes > 0,
    konvektion: S2.convection > 0,
    sturmfarbe: S2.stormTint > 0,
    bandrueck: S2.bandRelax > 0,
    curl: S2.flow === "curl",
    partikel: S2.look !== "dye",
    weich: S2.look === "particles",
    verblassen: S2.look === "pure",
    pflege: Number(S2.fxCare) > 1
  };
}
function fluidCode(v) {
  let c = COMMON + FLUID_BASIS + ANFANGSWIND + (v.bfecc ? BFECC : BFECC_AUS);
  if (!v.fluid) return c;
  c += ADVEKTION + WIRBELSTAERKE;
  c += v.jets ? JETS : JETS_AUS;
  c += v.coriolis ? CORIOLIS : CORIOLIS_AUS;
  c += v.sturm ? STURMANTRIEB : STURMANTRIEB_AUS;
  c += v.turbulenz ? TURBULENZ : TURBULENZ_AUS;
  c += v.wirbelv ? WIRBELVERSTAERKUNG : WIRBELVERSTAERKUNG_AUS;
  c += v.reibung ? REIBUNG : REIBUNG_AUS;
  return c + KRAEFTE + DRUCK;
}
function farbpflegeSeltener(code) {
  const alt = "  let dt = S.dt;\n  let z = Z(p);";
  if (!code.includes(alt)) throw new Error("Farbpflege: Stelle fehlt");
  const auf = "  textureStore(dst, id.xy, id.z, vec4f(relaxColor(";
  if (!code.includes(auf)) throw new Error("Farbpflege: Aufruf fehlt");
  return "var<private> pflegeHier: bool = false;\n" + code.replace(alt, "  if (!pflegeHier) { return c0; }\n  let dt = S.dt * S.mode.z;\n  let z = Z(p);").replaceAll(auf, "  pflegeHier = (((id.x >> 3u) + (id.y >> 3u) + id.z) % u32(S.mode.z)) == u32(S.mode.w);\n" + auf);
}
function tracerCode(v) {
  let c = COMMON + TRACER_BASIS + (v.bfecc ? BFECC : BFECC_AUS);
  c += v.streifen ? FEINSTREIFEN : FEINSTREIFEN_AUS;
  c += v.konvektion ? KONVEKTION : KONVEKTION_AUS;
  c += v.sturmfarbe ? STURMFARBE : STURMFARBE_AUS;
  c += v.bandrueck ? BANDRUECK : BANDRUECK_AUS;
  c += FARBSTOFF;
  if (v.curl) c += CURLFLUSS;
  if (v.partikel) c += PARTIKEL;
  if (v.weich) c += PARTIKEL_WEICH;
  if (v.verblassen) c += PARTIKEL_VERBLASSEN;
  return v.pflege ? farbpflegeSeltener(c) : c;
}
function eintritte(v) {
  const fluid = ["initVel", "clear"];
  if (v.fluid) fluid.push("advect", "curl", "forces", "divergence", "jacobi", "project", ...v.jets ? ["zonalClear", "zonalSum"] : []);
  const tracers = ["initDye", "advectDye", "pflegeZiel", "bandLut"];
  if (v.curl) tracers.push("flowField");
  if (v.partikel) tracers.push("moveParticles");
  if (v.weich) tracers.push("blurRelax");
  if (v.verblassen) tracers.push("blurFade");
  return { fluid, tracers };
}
function frameCount(app) {
  return app.frame;
}
async function selftest(app) {
  const d = app.device, n = 256;
  const common2 = COMMON.slice(0, COMMON.indexOf("// Richtung -> (st in [0,1]²"));
  const fld = "fn fld(p: vec3f) -> f32 { return sin(p.x * 9.0) * 0.5 + p.y * 0.3; }";
  const strip = common2.replace(/@group\(0\) @binding\(0\) var<uniform> S: Sim;/, "");
  const tex = d.createTexture({ size: [n, n, 6], format: "rgba16float", usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING });
  const fill = d.createComputePipeline({ layout: "auto", compute: { entryPoint: "main", module: d.createShaderModule({ code: strip + fld + `
    @group(0) @binding(0) var dst: texture_storage_2d_array<rgba16float, write>;
    @compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) id: vec3u) {
      textureStore(dst, id.xy, id.z, vec4f(fld(faceDir(id.z, (vec2f(id.xy) + 0.5) / ${n}.0)), 0.0, 0.0, 1.0));
    }` }) } });
  const test = d.createComputePipeline({ layout: "auto", compute: { entryPoint: "main", module: d.createShaderModule({ code: strip + fld + `
    @group(0) @binding(0) var t: texture_cube<f32>;
    @group(0) @binding(1) var s: sampler;
    @group(0) @binding(2) var<storage, read_write> o: array<atomic<u32>, 4>;
    @compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) id: vec3u) {
      let st = (vec2f(id.xy) + vec2f(0.37, 0.61)) / ${n}.0;
      let p = faceDir(id.z, st);
      let e = u32(abs(textureSampleLevel(t, s, p, 0.0).r - fld(p)) * 1e6);
      if (min(min(st.x, 1.0 - st.x), min(st.y, 1.0 - st.y)) * ${n}.0 < 1.5) { atomicMax(&o[0], e); } else { atomicMax(&o[1], e); }
    }` }) } });
  const out = d.createBuffer({ size: 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC });
  const rd = d.createBuffer({ size: 16, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
  const e = d.createCommandEncoder();
  const ps = e.beginComputePass();
  ps.setPipeline(fill);
  ps.setBindGroup(0, d.createBindGroup({ layout: fill.getBindGroupLayout(0), entries: [{ binding: 0, resource: tex.createView({ dimension: "2d-array" }) }] }));
  ps.dispatchWorkgroups(n / 8, n / 8, 6);
  ps.setPipeline(test);
  ps.setBindGroup(0, d.createBindGroup({ layout: test.getBindGroupLayout(0), entries: [
    { binding: 0, resource: tex.createView({ dimension: "cube" }) },
    { binding: 1, resource: d.createSampler({ magFilter: "linear", minFilter: "linear" }) },
    { binding: 2, resource: { buffer: out } }
  ] }));
  ps.dispatchWorkgroups(n / 8, n / 8, 6);
  ps.end();
  e.copyBufferToBuffer(out, 0, rd, 0, 16);
  d.queue.submit([e.finish()]);
  await rd.mapAsync(GPUMapMode.READ);
  const r = new Uint32Array(rd.getMappedRange().slice(0));
  rd.destroy();
  out.destroy();
  tex.destroy();
  const edge = r[0] / 1e6, interior = r[1] / 1e6;
  return { edge, interior, seamless: edge < Math.max(0.01, interior * 20) };
}
async function runSelftest(app) {
  const el = document.getElementById("diag-msg");
  const r = await app.selftest();
  if (!r.seamless && !app.S.seamless) {
    app.S.seamless = true;
    app.buildPipes(true);
    app.panel.refresh();
    app.remember();
  }
  if (el) el.textContent = r.seamless ? t(
    `Nahtlos: Fehler an Kanten ${r.edge.toFixed(4)}, innen ${r.interior.toFixed(4)}. „Exakte Kanten“ ist nicht nötig. Sichtbare Übergänge kommen dann nicht von der Abtastung (siehe docs/STATUS.md).`,
    `Seamless: error at edges ${r.edge.toFixed(4)}, inside ${r.interior.toFixed(4)}. “Exact edges” is not needed. Visible transitions then do not come from sampling (see docs/STATUS.md).`
  ) : t(
    `Naht gefunden: Fehler an Kanten ${r.edge.toFixed(4)}, innen ${r.interior.toFixed(4)}. „Exakte Kanten“ ist jetzt an.`,
    `Seam found: error at edges ${r.edge.toFixed(4)}, inside ${r.interior.toFixed(4)}. “Exact edges” is now on.`
  );
}
function grabFrame(app) {
  return new Promise((resolve) => {
    app.grab = async () => {
      const c = document.createElement("canvas");
      c.width = canvas.width;
      c.height = canvas.height;
      const g = c.getContext("2d");
      if (app.offscreen) {
        const url = await app.capture();
        const img = new Image();
        img.src = url;
        await img.decode();
        g.drawImage(img, 0, 0);
      } else {
        g.drawImage(canvas, 0, 0);
      }
      resolve(c);
    };
  });
}
async function filmstrip(app, o = {}) {
  const frames = o.frames ?? 8, cols = o.cols ?? 4, scale = o.scale ?? 0.5;
  const shots = [];
  const stats = [];
  let prev = null;
  let w = 0, h = 0;
  for (let k = 0; k < frames; k++) {
    if (k > 0) {
      if (o.everySteps) {
        const target = app.frame + o.everySteps;
        while (app.frame < target) await new Promise((r) => setTimeout(r, 30));
      } else await new Promise((r) => setTimeout(r, (o.everySeconds ?? 2) * 1e3));
    }
    const c = await app.grabFrame();
    if (!w) {
      w = Math.max(1, Math.round(c.width * scale));
      h = Math.max(1, Math.round(c.height * scale));
    }
    const small = document.createElement("canvas");
    small.width = w;
    small.height = h;
    const g2 = small.getContext("2d", { willReadFrequently: true });
    g2.drawImage(c, 0, 0, w, h);
    const px = g2.getImageData(0, 0, w, h).data;
    const L = (i) => 0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2];
    let lap = 0, cnt = 0, diff = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      const v = L(i);
      if (v < 8) continue;
      lap += Math.abs(4 * v - L(i - 4) - L(i + 4) - L(i - w * 4) - L(i + w * 4));
      if (prev) diff += Math.abs(v - (0.3 * prev[i] + 0.59 * prev[i + 1] + 0.11 * prev[i + 2]));
      cnt++;
    }
    prev = new Uint8ClampedArray(px);
    stats.push({ t: +app.time.toFixed(2), frame: app.frame, fps: app.fpsNow, detail: +(lap / Math.max(cnt, 1)).toFixed(3), change: +(diff / Math.max(cnt, 1)).toFixed(3) });
    shots.push(small);
  }
  const rows = Math.ceil(frames / cols), foot = 54;
  const sheet = document.createElement("canvas");
  sheet.width = w * cols;
  sheet.height = h * rows + foot;
  const g = sheet.getContext("2d");
  g.fillStyle = "#000";
  g.fillRect(0, 0, sheet.width, sheet.height);
  g.font = "13px monospace";
  shots.forEach((c, k) => {
    const x = k % cols * w, y = Math.floor(k / cols) * h;
    g.drawImage(c, x, y);
    g.fillStyle = "rgba(0,0,0,0.55)";
    g.fillRect(x, y, 230, 20);
    g.fillStyle = "#eee";
    g.fillText(`t=${stats[k].t}s  detail ${stats[k].detail}  Δ ${stats[k].change}`, x + 5, y + 14);
  });
  g.fillStyle = "#ccc";
  const line1 = `${app.preset.name} · ${app.S.flow}+${app.S.look} · ${app.S.quality} · ${app.S.velRes}²/${app.S.dyeRes}² · ${app.S.particles} ${t("Partikel", "particles")} · ${app.fpsNow} fps · ${t("Zeitraffer", "time lapse")} ${app.S.timeScale}×`;
  const line2 = `jet ${app.S.jetStrength} · Ω ${app.S.omega}${app.S.retro ? " retro" : ""} · conf ${app.S.confinement} · turb ${app.S.turbulence} · bandRelax ${app.S.bandRelax} · spawn ${app.S.stormSpawn}/${app.S.kickLife}s · relief ${app.S.relief} · v0.3.0`;
  g.fillText(line1, 8, h * rows + 20);
  g.fillText(line2, 8, h * rows + 42);
  return { image: sheet.toDataURL("image/png"), stats };
}
async function recordFilmstrip(app) {
  const msg = (x) => {
    const el = document.getElementById("diag-msg");
    if (el) el.textContent = x;
  };
  const btn = document.getElementById("btn-film");
  if (btn) btn.disabled = true;
  msg(t("Nehme 8 Bilder in 14 s auf …", "Recording 8 frames over 14 s …"));
  try {
    const f = await app.filmstrip({ frames: 8, everySeconds: 2 });
    const a = document.createElement("a");
    a.href = f.image;
    a.download = `procedural-planets-${app.preset.name.replace(/[^\w-]+/g, "-")}-${Date.now()}.png`;
    a.click();
    msg(t("Gespeichert. Das PNG enthält die wichtigsten Einstellungen in der Fußzeile.", "Saved. The PNG lists the key settings in its footer."));
  } catch (e) {
    msg(`${t("Aufnahme fehlgeschlagen:", "Recording failed:")} ${e instanceof Error ? e.message : String(e)}`);
  }
  if (btn) btn.disabled = false;
}
function writeSim(a, dt, init = false) {
  const d = a.simData;
  const js = a.S.jetStrength;
  const eddy = 0.06 * a.S.eddyStrength;
  const list = a.activeStorms();
  d.set([
    dt,
    a.time,
    a.frame,
    a.S.velRes,
    a.S.dyeRes,
    a.flow.n,
    a.S.vortexStrength,
    a.S.omega * a.dir(),
    js,
    a.S.jetRelax,
    a.S.turbulence * eddy * 0.05,
    a.S.turbScale,
    a.S.confinement,
    a.S.drag,
    a.S.fineStripes,
    a.S.bfecc ? 1 : 0,
    a.S.bandRelax,
    a.S.convection,
    eddy * a.S.stormStrength,
    list.length,
    a.S.curlStrength * eddy,
    a.S.curlFreq,
    a.S.curlSpeed,
    a.S.curlOctaves,
    a.S.particles,
    a.S.lifetime,
    jeSchritt(a, a.S.opacity),
    jeSchritt(a, a.S.blur),
    // Shader-Rauschen: Planeten-Seed plus Lauf-Seed ("Neu starten" würfelt nur den Lauf neu).
    (a.S.seed + a.runSeed) % 1e5,
    a.S.bandWobble,
    a.S.stormTint,
    a.S.vortexCount
  ], 0);
  d.set([...a.centre, a.S.fade], OFF_CENTRE);
  d.set([...a.camBody(), a.lookMode() === "dye" ? 0 : a.S.viewFocus], OFF_VIEW);
  d.set([a.lookMode() === "pure" ? 1 : 0, eddy, ...pflegeFaktor(a)], OFF_MODE);
  list.forEach((s, i) => {
    const la = s.lat * Math.PI / 180, lo = s.lon * Math.PI / 180;
    d.set([Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo), s.radius * a.S.stormSize * Math.PI / 180], OFF_STORMS + i * 4);
    d.set([s.sign * s.strength, ...s.color], OFF_INFO + i * 4);
    let w = s.kick > 0 ? Math.sin(Math.PI * (1 - s.kick / Math.max(s.life, 1e-3))) : a.flowMode() === "curl" ? 1 : a.S.stormHold;
    if (init && s.kick === 0) w = 1;
    d[OFF_WEIGHT + i] = w;
  });
  a.device.queue.writeBuffer(a.simBuf, 0, d);
}
function bind(app, a, b, dst, buf = app.zonal) {
  if (!app.S.fxBind) return neueBindung(app, a, b, dst, buf);
  const z = zielFuer(app, dst), l = lutFuer(app, dst);
  return gemerkteBindung(app, [(a ?? app.dummy).tex, (b ?? app.dummy).tex, dst.tex, buf, z.tex, l.tex], () => neueBindung(app, a, b, dst, buf));
}
const zielFuer = (app, dst) => app.ziel && dst !== app.ziel ? app.ziel : app.dummy;
const lutFuer = (app, dst) => app.lut && dst !== app.lut ? app.lut : app.dummy;
function neueBindung(app, a, b, dst, buf) {
  return app.device.createBindGroup({
    layout: app.computeLayout,
    entries: [
      { binding: 0, resource: { buffer: app.simBuf } },
      { binding: 1, resource: app.sampler },
      { binding: 2, resource: (a ?? app.dummy).cube },
      { binding: 3, resource: (b ?? app.dummy).cube },
      { binding: 4, resource: dst.store },
      { binding: 5, resource: { buffer: buf } },
      { binding: 6, resource: (a ?? app.dummy).store },
      { binding: 7, resource: (b ?? app.dummy).store },
      { binding: 8, resource: zielFuer(app, dst).cube },
      { binding: 9, resource: lutFuer(app, dst).store }
    ]
  });
}
function run2D(app, pass, pipe, a, b, dst) {
  pass.setPipeline(app.pipes[pipe]);
  pass.setBindGroup(0, app.bind(a, b, dst));
  const g = Math.ceil(dst.n / 8);
  pass.dispatchWorkgroups(g, g, 6);
}
function initFields(a, enc, all) {
  a.buildPipes(a.S.seamless);
  const pass = enc.beginComputePass();
  if (all) {
    a.run2D(pass, "initVel", null, null, a.vel[0]);
    a.run2D(pass, "clear", null, null, a.prs[0]);
    a.run2D(pass, "clear", null, null, a.aux);
    a.vc = 0;
    a.pc = 0;
  }
  a.run2D(pass, "initDye", null, null, a.dye[0]);
  a.dc = 0;
  pass.end();
  if (all) enc.clearBuffer(a.parts);
}
function step(a, enc) {
  const pass = enc.beginComputePass();
  let flowSrc;
  if (a.flowMode() === "fluid") {
    a.run2D(pass, "advect", a.vel[a.vc], null, a.vel[1 - a.vc]);
    a.vc = 1 - a.vc;
    a.run2D(pass, "curl", a.vel[a.vc], null, a.aux);
    if (a.pipes.zonalClear) {
      pass.setPipeline(a.pipes.zonalClear);
      pass.setBindGroup(0, a.bind(null, null, a.div));
      pass.dispatchWorkgroups(4);
      a.run2D(pass, "zonalSum", a.vel[a.vc], null, a.div);
    }
    a.run2D(pass, "forces", a.vel[a.vc], a.aux, a.vel[1 - a.vc]);
    a.vc = 1 - a.vc;
    a.run2D(pass, "divergence", a.vel[a.vc], null, a.div);
    for (let i = 0; i < a.S.iterations; i++) {
      a.run2D(pass, "jacobi", a.prs[a.pc], a.div, a.prs[1 - a.pc]);
      a.pc = 1 - a.pc;
    }
    a.run2D(pass, "project", a.vel[a.vc], a.prs[a.pc], a.vel[1 - a.vc]);
    a.vc = 1 - a.vc;
    flowSrc = a.vel[a.vc];
  } else {
    a.run2D(pass, "flowField", null, null, a.flow);
    flowSrc = a.flow;
  }
  const look = a.lookMode();
  if (look !== "pure" && a.ziel && a.lut) {
    a.run2D(pass, "pflegeZiel", null, null, a.ziel);
    pass.setPipeline(a.pipes.bandLut);
    pass.setBindGroup(0, a.bind(null, null, a.lut));
    pass.dispatchWorkgroups(Math.ceil(a.lut.n / 64));
  }
  if (look === "dye") {
    a.run2D(pass, "advectDye", a.dye[a.dc], flowSrc, a.dye[1 - a.dc]);
    a.dc = 1 - a.dc;
    pass.end();
  } else {
    pass.end();
    const cur = a.dye[a.dc], nxt = a.dye[1 - a.dc];
    enc.copyTextureToTexture({ texture: cur.tex }, { texture: nxt.tex }, [cur.n, cur.n, 6]);
    const p2 = enc.beginComputePass();
    p2.setPipeline(a.pipes.moveParticles);
    p2.setBindGroup(0, a.bind(cur, flowSrc, nxt, a.parts));
    const groups = Math.ceil(a.S.particles / 64);
    p2.dispatchWorkgroups(Math.min(groups, 65535), Math.ceil(groups / 65535));
    a.run2D(p2, look === "pure" ? "blurFade" : "blurRelax", nxt, null, cur);
    p2.end();
  }
  return flowSrc;
}
function dtStep(a) {
  return a.warm > 0 ? DT : DT * Math.min(1, a.S.timeScale) * takt(a.S);
}
function simStep(a, enc) {
  a.buildPipes(a.S.seamless);
  const dt = a.dtStep();
  a.time += dt;
  a.frame++;
  a.updateStorms(dt);
  a.writeSim(dt);
  return a.step(enc);
}
function submitStep(a) {
  const e = a.device.createCommandEncoder();
  const f = a.simStep(e);
  a.device.queue.submit([e.finish()]);
  return f;
}
function activeStorms(a) {
  return a.storms.filter((s) => s.kick > 0 || a.S.storms).slice(0, MAX_STORMS);
}
function faceMainStorm(a) {
  if (!a.S.focusStorm) return;
  let main = null;
  a.storms.forEach((st, i) => {
    if (i < a.preset.storms.length && Math.abs(st.lat) < 70 && (!main || st.radius > main.radius)) main = st;
  });
  if (!main) return;
  const camAz = Math.PI / 2 - a.cam.yaw;
  a.spin = main.lon * Math.PI / 180 - (camAz + 0.3 * a.dir());
}
function updateStorms(a, dt) {
  for (const s of a.storms) {
    if (s.kick > 0) {
      s.kick = Math.max(0, s.kick - dt);
      continue;
    }
    const la = s.lat * Math.PI / 180;
    s.lon -= a.jetAt(la) * dt / Math.max(Math.cos(la), 0.2) * (180 / Math.PI);
  }
  a.storms = a.storms.filter((s, i) => i < a.preset.storms.length || s.kick > 0);
  if (a.flowMode() === "fluid" && Math.random() < a.S.stormSpawn * dt && a.activeStorms().length < MAX_STORMS) {
    const lat = (Math.random() * 2 - 1) * 65;
    const la = lat * Math.PI / 180;
    const zeta = -(a.jetAt(la + 0.01) - a.jetAt(la - 0.01));
    const spin = zeta === 0 ? Math.random() < 0.5 ? 1 : -1 : Math.sign(zeta);
    const anti = spin * (lat >= 0 ? 1 : -1) * a.dir() < 0;
    const band = bandTable(a.preset, a.S.contrast);
    const row2 = Math.round((lat + 90) / 180 * (TABLE - 1)) * 4;
    const color = anti ? hexToLinear(a.preset.cloud) : [band[row2] * 0.55, band[row2 + 1] * 0.5, band[row2 + 2] * 0.45];
    a.storms.push({
      lat,
      lon: Math.random() * 360,
      radius: 1.2 + Math.random() * 2.8,
      sign: spin,
      strength: 0.5 + Math.random() * 0.6,
      color,
      kick: a.S.kickLife,
      life: a.S.kickLife
    });
  }
}
function randomOptions(_a) {
  return { family: _a.S.rndFamily, bands: _a.S.rndBands, storms: _a.S.rndStorms, rings: _a.S.rndRings };
}
function applyPreset(a) {
  const p = a.S.preset === "Zufall" ? randomPreset(a.S.seed, a.randomOptions()) : presets.find((x) => x.name === a.S.preset) ?? presets[0];
  const t2 = p.tune;
  a.S.turbulence = t2.turbulence;
  a.S.convection = t2.convection;
  a.S.bandWobble = t2.bandWobble;
  a.S.stormTint = t2.stormTint;
  a.S.relief = t2.relief;
  a.usePreset(p);
  a.needsInit = true;
}
function usePreset(a, p) {
  a.preset = p;
  a.storms = a.preset.storms.map((s) => ({
    lat: s.lat,
    lon: s.lon,
    radius: s.radius,
    strength: s.strength,
    kick: 0,
    life: 0,
    sign: (s.kind === "cyclone" ? 1 : -1) * (s.lat >= 0 ? 1 : -1) * a.dir(),
    color: hexToLinear(s.color)
  }));
  a.jets = windTable(a.preset).map((v) => v * a.dir());
  a.writeTables();
  a.panel?.refresh();
  a.updateInfo();
}
function writeTables(a) {
  const d = a.simData;
  d.set(a.jets, OFF_JETS);
  const bands = bandTable(a.preset, a.S.contrast);
  d.set(bands, OFF_BANDS);
  d.set([...hexToLinear(a.preset.cloud), 1], OFF_CLOUD);
  const c = [0, 0, 0];
  let wsum = 0;
  for (let i = 0; i < TABLE; i++) {
    const w = Math.cos((-0.5 + i / (TABLE - 1)) * Math.PI) + 1e-3;
    for (let k = 0; k < 3; k++) c[k] += bands[i * 4 + k] * w;
    wsum += w;
  }
  a.centre = [c[0] / wsum, c[1] / wsum, c[2] / wsum];
}
function camBody(a) {
  const cy = Math.cos(a.cam.pitch);
  const eye = [Math.sin(a.cam.yaw) * cy, Math.sin(a.cam.pitch), Math.cos(a.cam.yaw) * cy];
  const m = planetRotation(a.preset.tilt * Math.PI / 180, a.spin);
  return normalize([
    m[0][0] * eye[0] + m[1][0] * eye[1] + m[2][0] * eye[2],
    m[0][1] * eye[0] + m[1][1] * eye[1] + m[2][1] * eye[2],
    m[0][2] * eye[0] + m[1][2] * eye[1] + m[2][2] * eye[2]
  ]);
}
function jetAt(a, latRad) {
  const x = Math.min(Math.max((latRad / Math.PI + 0.5) * (TABLE - 1), 0), TABLE - 1);
  const i = Math.floor(x), j = Math.min(i + 1, TABLE - 1);
  return (a.jets[i] + (a.jets[j] - a.jets[i]) * (x - i)) * a.S.jetStrength;
}
function flowMode(_a) {
  return _a.S.flow;
}
function lookMode(_a) {
  return _a.S.look;
}
function dir(_a) {
  return _a.S.retro ? -1 : 1;
}
function applyQuality(a, fromUI) {
  const q = QUALITY[a.S.quality];
  if (fromUI && q) {
    const f = a.S.look === "dye" && q.fluid ? q.fluid : null;
    a.S.velRes = f ? f.velRes : q.velRes;
    a.S.dyeRes = q.dyeRes;
    a.S.curlRes = q.curlRes;
    a.S.particles = q.particles;
    a.S.pixelDensity = f ? f.dpr : q.dpr;
    if (q.iterations) a.S.iterations = q.iterations;
  }
  a.dpr = a.S.pixelDensity;
  a.allocVel();
  a.allocDye();
  a.allocParticles();
}
function calibrate(a) {
  a.calibrated = true;
  if (a.stepMs <= STEP_BUDGET_MS) return;
  if (a.S.fxCare === "1") {
    a.S.fxCare = "8";
    a.onChange("fxCare");
    a.panel.refresh();
    a.stepMs = 0;
    a.calibrated = false;
    return;
  }
  if (a.downgrades >= AUTO_TIERS.length) return;
  const idx = AUTO_TIERS.findIndex(([, dye]) => dye < a.S.dyeRes);
  if (idx < 0) return;
  [a.S.velRes, a.S.dyeRes] = AUTO_TIERS[idx];
  a.downgrades++;
  a.allocVel();
  a.allocDye();
  a.panel.refresh();
  a.stepMs = 0;
  a.calibrated = false;
  a.warmStart = performance.now();
  loadNote.textContent = t(`Qualität für 60 fps angepasst (${a.S.velRes}² / ${a.S.dyeRes}²)`, `Quality adjusted for 60 fps (${a.S.velRes}² / ${a.S.dyeRes}²)`);
}
function adaptScale(a, real) {
  if (!a.S.autoQuality) {
    a.renderScale = 1;
    return;
  }
  a.scaleAcc += real;
  a.scaleFrames++;
  if (a.scaleAcc < 1) return;
  const fps = a.scaleFrames / a.scaleAcc;
  a.scaleAcc = 0;
  a.scaleFrames = 0;
  if (fps < Number(a.S.fxTarget) * 56 / 60) {
    a.renderScale = Math.max(0.5, a.renderScale - 0.1);
    a.goodSeconds = 0;
  } else if (++a.goodSeconds >= 3 && a.renderScale < 1) {
    a.renderScale = Math.min(1, a.renderScale + 0.05);
    a.goodSeconds = 0;
  }
}
function resize(a) {
  if (a.kopflos) return;
  const dpr = a.dpr * (a.S.autoQuality && !(a.S.fxDynIntern && a.S.fxUp !== "off") ? a.renderScale : 1);
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}
function cubeField(a, n) {
  const tex = a.device.createTexture({
    size: [n, n, 6],
    format: "rgba16float",
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.COPY_SRC | GPUTextureUsage.COPY_DST
  });
  return {
    tex,
    n,
    cube: tex.createView({ dimension: "cube" }),
    store: tex.createView({ dimension: "2d-array" })
  };
}
const LUT_N = 4096;
function tabelle(a, n) {
  const tex = a.device.createTexture({ size: [n, 1, 1], format: "rgba16float", usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING });
  const store = tex.createView({ dimension: "2d-array" });
  return { tex, n, cube: store, store };
}
function allocVel(a) {
  felderNeu(a);
  for (const f of [...a.vel, ...a.prs]) f.tex.destroy();
  a.aux?.tex.destroy();
  a.div?.tex.destroy();
  a.flow?.tex.destroy();
  const n = a.S.velRes;
  a.device.pushErrorScope("out-of-memory");
  a.vel = [a.cubeField(n), a.cubeField(n)];
  a.prs = [a.cubeField(n), a.cubeField(n)];
  a.aux = a.cubeField(n);
  a.div = a.cubeField(n);
  a.flow = a.cubeField(a.S.curlRes);
  a.needsInit = true;
  a.device.popErrorScope().then((err) => {
    if (!err) return;
    if (a.S.curlRes > 256) a.S.curlRes = Math.max(256, a.S.curlRes / 2 | 0);
    else a.S.velRes = Math.max(32, a.S.velRes / 2 | 0);
    a.memoryNote();
    a.allocVel();
  });
}
function memoryNote(a) {
  a.panel?.refresh();
  const el = document.getElementById("diag-msg") ?? loadNote;
  el.textContent = t("Nicht genug Grafikspeicher: Auflösung automatisch halbiert.", "Not enough GPU memory: resolution halved automatically.");
}
function allocDye(a) {
  felderNeu(a);
  for (const f of a.dye) f.tex.destroy();
  a.device.pushErrorScope("out-of-memory");
  a.dye = [a.cubeField(a.S.dyeRes), a.cubeField(a.S.dyeRes)];
  a.ziel?.tex.destroy();
  a.lut?.tex.destroy();
  a.ziel = a.cubeField(Math.max(32, a.S.dyeRes >> 3));
  a.lut = tabelle(a, LUT_N);
  a.device.popErrorScope().then((err) => {
    if (!err || a.S.dyeRes <= 128) return;
    a.S.dyeRes = Math.max(128, a.S.dyeRes / 2 | 0);
    a.memoryNote();
    a.allocDye();
  });
  a.needsDye = true;
}
function allocParticles(a) {
  const want = Math.min(a.S.particles, Math.floor(a.device.limits.maxStorageBufferBindingSize / 32));
  a.S.particles = want;
  if (want <= a.partCapacity) return;
  felderNeu(a);
  a.parts?.destroy();
  a.device.pushErrorScope("out-of-memory");
  a.parts = a.device.createBuffer({ size: want * 32, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
  a.partCapacity = want;
  a.device.popErrorScope().then((err) => {
    if (!err || want <= 16384) return;
    a.partCapacity = 0;
    a.S.particles = Math.max(16384, Math.floor(want / 2 / 16384) * 16384);
    a.allocParticles();
    a.panel?.refresh();
    loadNote.textContent = t(`Nicht genug Grafikspeicher: ${a.S.particles} Partikel`, `Not enough GPU memory: ${a.S.particles} particles`);
  });
}
function ersetze(code, alt, neu2) {
  if (!code.includes(alt)) throw new Error(`Grafik-Zusatz: Stelle fehlt: ${alt}`);
  return code.replace(alt, neu2);
}
const ZWISCHEN = (
  /* wgsl */
  `
fn zwischenQ(q: vec3f) -> vec3f { return normalize(q - textureSampleLevel(velTex, samp, q, 0.0).xyz * U.p7.z); }
`
);
const RAUSCH = (
  /* wgsl */
  `
var<private> gRausch: f32 = 0.0;
fn rauschen(p: vec2f) -> f32 { let q = p + 5.588238 * (U.p7.y % 64.0); return fract(52.9829189 * fract(dot(q, vec2f(0.06711056, 0.00583715)))); }
`
);
const MUSTER = {
  checker: "let phase = select(1u, 0u, U.p7.w > 0.0); let o = f32((u32(vin.pos.y) + phase) & 1u); v.ndc.x = (2.0 * floor(vin.pos.x) + o + 0.5) * abs(U.p7.w) - 1.0;",
  lines: "let o = select(1.0, 0.0, U.p7.w > 0.0); v.ndc.y = 1.0 - (2.0 * floor(vin.pos.y) + o + 0.5) * abs(U.p7.w);"
};
const HIMMEL_CACHE = (
  /* wgsl */
  `
var<private> gPix: vec2i;
@group(0) @binding(7) var himmelBild: texture_2d<f32>;
fn hook_himmel(dir: vec3f) -> vec3f { return textureLoad(himmelBild, gPix, 0).rgb; }
@fragment fn fsHimmel(vin: VOut) -> @location(0) vec4f {
  let wp = U.invViewProj * vec4f(vin.ndc, 1.0, 1.0);
  return vec4f(himmelEcht(normalize(wp.xyz / wp.w - U.camPos.xyz)), 1.0);
}
`
);
function mitZusatz(code0, z) {
  let code = code0;
  if (z.zwischen) code = ersetze(code, "let q = pom.q;", "let q = zwischenQ(pom.q);") + ZWISCHEN;
  if (z.rausch) {
    if (code.includes("let N = 48;")) {
      code = ersetze(code, "let N = 48;", "let N = 24;");
      code = ersetze(code, "let t = tPlanet + h * f32(i);", "let t = tPlanet + h * (f32(i) - gRausch);");
      code = ersetze(code, "let h2 = te / 24.0;", "let h2 = te / 12.0;");
      code = ersetze(code, "for (var j = 0; j < 24; j++) { tau += arghDicht((p + sun * (h2 * (f32(j) + 0.5))) * s)", "for (var j = 0; j < 12; j++) { tau += arghDicht((p + sun * (h2 * (f32(j) + gRausch))) * s)");
    }
    if (code.includes("fn pomHeight")) {
      code = ersetze(code, "for (var i = 1; i <= 24; i++) {\n      let rd = H * f32(i) / 24.0;", "for (var i = 1; i <= 12; i++) {\n      let rd = H * (f32(i) - gRausch) / 12.0;");
      code = ersetze(code, "for (var j = 1; j <= 12; j++) {\n          let t = maxT * f32(j) / 12.0;", "for (var j = 1; j <= 6; j++) {\n          let t = maxT * (f32(j) - gRausch) / 6.0;");
    }
    code += RAUSCH;
  }
  if (z.himmel) {
    if (code.includes("fn hook_himmel(dir: vec3f) -> vec3f { return skyColor")) {
      code = ersetze(code, "fn hook_himmel(dir: vec3f) -> vec3f { return skyColor", "fn himmelEcht(dir: vec3f) -> vec3f { return skyColor") + HIMMEL_CACHE;
    }
  }
  const cache = z.himmel && code.includes("fn fsHimmel");
  if (z.muster !== "off" || z.rausch || cache) {
    code = ersetze(code, "@fragment\nfn fs(vin: VOut) -> @location(0) vec4f {", "fn fsKern(vin: VOut) -> vec4f {");
    code += `
@fragment fn fs(vin: VOut) -> @location(0) vec4f {
  var v = vin;
  ${cache ? "gPix = vec2i(vin.pos.xy);" : ""}
  ${z.rausch ? "gRausch = rauschen(vin.pos.xy);" : ""}
  ${z.muster === "off" ? "" : MUSTER[z.muster]}
  return fsKern(v);
}
`;
  }
  return code;
}
function buildPipes(a, seamless) {
  const v = varianten(a.S);
  const key = JSON.stringify([seamless, v]);
  if (a.pipesBuilt === key) return;
  a.fluidModule = module$1(a, "fluid", fluidCode(v));
  a.tracerModule = module$1(a, "tracers", tracerCode(v));
  const layout = a.device.createPipelineLayout({ bindGroupLayouts: [a.computeLayout] });
  const constants = { SEAMLESS: seamless ? 1 : 0 };
  const e = eintritte(v);
  for (const n of Object.keys(a.pipes)) delete a.pipes[n];
  for (const n of e.fluid) a.pipes[n] = a.device.createComputePipeline({ layout, compute: { module: a.fluidModule, entryPoint: n, constants } });
  for (const n of e.tracers) a.pipes[n] = a.device.createComputePipeline({ layout, compute: { module: a.tracerModule, entryPoint: n, constants } });
  a.pipesBuilt = key;
}
function buildRenderPipe(a) {
  const v = renderVarianten(a.preset, a.S);
  const z = zusatz(a);
  const key = JSON.stringify(z ? [v, z] : v);
  if (a.renderKey === key) return;
  const code = z ? mitZusatz(renderCode(v), z) : renderCode(v);
  const m = module$1(a, "render", code);
  const cache = code.includes("fn fsHimmel");
  a.renderPipe = a.device.createRenderPipeline({
    layout: cache ? layoutMitHimmel(a) : a.renderPipeLayout,
    vertex: { module: m, entryPoint: "vs" },
    fragment: { module: m, entryPoint: "fs", targets: [{ format: z ? z.format : a.format }] },
    primitive: { topology: "triangle-list" },
    ...z && z.proben > 1 ? { multisample: { count: z.proben } } : {}
  });
  a.himmelPipe = cache ? a.device.createRenderPipeline({ layout: "auto", vertex: { module: m, entryPoint: "vs" }, fragment: { module: m, entryPoint: "fsHimmel", targets: [{ format: "rgba16float" }] } }) : null;
  a.renderKey = key;
}
function layoutMitHimmel(a) {
  const F = GPUShaderStage.FRAGMENT;
  const bild = (binding, viewDimension) => ({ binding, visibility: F, texture: { sampleType: "float", viewDimension } });
  return a.device.createPipelineLayout({ bindGroupLayouts: [a.device.createBindGroupLayout({ entries: [
    { binding: 0, visibility: F, buffer: { type: "uniform" } },
    { binding: 1, visibility: F, sampler: { type: "filtering" } },
    bild(2, "cube"),
    bild(3, "cube"),
    bild(4, "cube"),
    bild(5, "cube"),
    bild(6, "2d-array"),
    bild(7, "2d"),
    bild(8, "cube")
  ] })] });
}
function module$1(a, label, code) {
  const m = a.device.createShaderModule({ label, code });
  m.getCompilationInfo().then((info) => {
    const errs = info.messages.filter((x) => x.type === "error");
    if (errs.length) fail(`<b>Shader ${label}:</b> ` + errs.map((x) => `Zeile ${x.lineNum}: ${x.message}`).join("<br>"));
  });
  return m;
}
const fxSchluessel = Object.keys(DEFAULTS).filter((k) => k.startsWith("fx"));
function snapshot(a) {
  const { paused: _paused, ...rest } = a.S;
  for (const k of fxSchluessel) if (rest[k] === DEFAULTS[k]) delete rest[k];
  return JSON.stringify({ v: 1, s: rest, preset: a.preset });
}
function remember(a) {
  clearTimeout(a.hTimer);
  a.hTimer = window.setTimeout(() => {
    const snap = a.snapshot();
    if (a.history[a.hIndex] === snap) return;
    a.history = a.history.slice(0, a.hIndex + 1);
    a.history.push(snap);
    if (a.history.length > 100) a.history.shift();
    a.hIndex = a.history.length - 1;
    a.updateUndoButtons();
  }, 400);
}
function undo(a) {
  if (a.hIndex > 0) {
    a.hIndex--;
    a.restore(a.history[a.hIndex]);
    a.updateUndoButtons();
  }
}
function redo(a) {
  if (a.hIndex < a.history.length - 1) {
    a.hIndex++;
    a.restore(a.history[a.hIndex]);
    a.updateUndoButtons();
  }
}
function updateUndoButtons(a) {
  const u = document.getElementById("btn-undo");
  const r = document.getElementById("btn-redo");
  if (u) u.disabled = a.hIndex <= 0;
  if (r) r.disabled = a.hIndex >= a.history.length - 1;
}
function restore(a, json) {
  const snap = JSON.parse(json);
  const prev = { ...a.S };
  const prevPreset = JSON.stringify(a.preset);
  const old = snap.s;
  const compat = old.track === "fluid" ? { flow: "fluid", look: "dye" } : old.track === "particles" ? { flow: "curl", look: "pure" } : {};
  delete old.track;
  const aus = Object.fromEntries(fxSchluessel.map((k) => [k, DEFAULTS[k]]));
  Object.assign(a.S, aus, old, compat, { paused: prev.paused });
  a.buildPipes(a.S.seamless);
  a.dpr = a.S.pixelDensity;
  if (prev.retro !== a.S.retro) a.spin = -a.spin;
  a.usePreset(snap.preset);
  if (prev.velRes !== a.S.velRes || prev.curlRes !== a.S.curlRes) a.allocVel();
  if (prev.dyeRes !== a.S.dyeRes) a.allocDye();
  if (prev.particles !== a.S.particles) a.allocParticles();
  if (prevPreset !== JSON.stringify(snap.preset) || prev.retro !== a.S.retro) a.needsInit = true;
  if (prev.flow !== a.S.flow || prev.look !== a.S.look) a.needsDye = true;
  if (prev.quality !== a.S.quality) {
    a.buildUI();
    return;
  }
  canvas.classList.toggle("map", a.S.map);
  a.updateVisibility();
  a.panel.refresh();
}
function encode(_a, json) {
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return "FGP1:" + btoa(bin);
}
function decode(_a, code) {
  const raw = code.trim().replace(/^FGP1:/, "");
  const bin = atob(raw);
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function loadSaves(_a) {
  try {
    return JSON.parse(localStorage.getItem("fgp-saves") || "[]");
  } catch {
    return [];
  }
}
function storeSaves(_a, list) {
  try {
    localStorage.setItem("fgp-saves", JSON.stringify(list));
  } catch {
  }
}
function buildSaveSection(a) {
  const box = document.createElement("div");
  box.className = "save-box";
  box.innerHTML = `
    <div class="row row-buttons">
      <button id="btn-undo" type="button">${t("↶ Rückgängig", "↶ Undo")}</button>
      <button id="btn-redo" type="button">${t("↷ Wiederholen", "↷ Redo")}</button>
    </div>
    <div class="row row-save">
      <input id="save-name" type="text" maxlength="40" placeholder="${t("Name, z. B. Mein Jupiter", "Name, e.g. My Jupiter")}">
      <button id="btn-save" type="button">${t("Speichern", "Save")}</button>
    </div>
    <div class="row row-save">
      <select id="save-list"></select>
      <button id="btn-load" type="button">${t("Laden", "Load")}</button>
      <button id="btn-delete" type="button" aria-label="${t("Gespeicherten Stand löschen", "Delete saved state")}">✕</button>
    </div>
    <div class="row row-save">
      <input id="code-in" type="text" placeholder="${t("Planeten-Code einfügen", "Paste planet code")}">
      <button id="btn-code-load" type="button">${t("Laden", "Load")}</button>
    </div>
    <div class="row row-buttons">
      <button id="btn-code-copy" type="button">${t("Planeten-Code kopieren", "Copy planet code")}</button>
    </div>
    <p class="note" id="save-msg" aria-live="polite"></p>`;
  a.panel.custom(box);
  const $ = (id) => box.querySelector("#" + id);
  const msg = (text) => {
    $("save-msg").textContent = text;
  };
  const fill = () => {
    const sel = $("save-list");
    const list = a.loadSaves();
    sel.innerHTML = list.length ? "" : `<option value="">${t("noch nichts gespeichert", "nothing saved yet")}</option>`;
    list.forEach((e, i) => {
      const o = document.createElement("option");
      o.value = String(i);
      o.textContent = e.name;
      sel.append(o);
    });
  };
  fill();
  $("btn-undo").addEventListener("click", () => a.undo());
  $("btn-redo").addEventListener("click", () => a.redo());
  $("btn-save").addEventListener("click", () => {
    const input = $("save-name");
    const name = input.value.trim() || `${a.preset.name} · ${(/* @__PURE__ */ new Date()).toLocaleString()}`;
    const list = a.loadSaves().filter((e) => e.name !== name);
    list.unshift({ name, code: a.encode(a.snapshot()) });
    a.storeSaves(list.slice(0, 50));
    fill();
    input.value = "";
    msg(t(`Gespeichert: ${name} (nur in diesem Browser).`, `Saved: ${name} (in a browser only).`));
  });
  $("btn-load").addEventListener("click", () => {
    const i = Number($("save-list").value);
    const e = a.loadSaves()[i];
    if (!e) return;
    a.restore(a.decode(e.code));
    a.remember();
    msg(t(`Geladen: ${e.name}`, `Loaded: ${e.name}`));
  });
  $("btn-delete").addEventListener("click", () => {
    const i = Number($("save-list").value);
    const list = a.loadSaves();
    if (!list[i]) return;
    const [gone] = list.splice(i, 1);
    a.storeSaves(list);
    fill();
    msg(t(`Gelöscht: ${gone.name}`, `Deleted: ${gone.name}`));
  });
  $("btn-code-copy").addEventListener("click", () => {
    const code = a.encode(a.snapshot());
    const input = $("code-in");
    navigator.clipboard.writeText(code).then(() => msg(t("Code kopiert. Einfügen und „Laden“ stellt genau diesen Planeten wieder her.", "Code copied. Paste it and press “Load” to restore exactly a planet."))).catch(() => {
      input.value = code;
      input.select();
      msg(t("Code steht im Feld oben, markiert zum Kopieren.", "The code is in the field above, selected for copying."));
    });
  });
  $("btn-code-load").addEventListener("click", () => {
    try {
      a.restore(a.decode($("code-in").value));
      a.remember();
      msg(t("Planet aus Code geladen.", "Planet loaded from code."));
    } catch {
      msg(t("Das ist kein gültiger Planeten-Code. Er beginnt mit FGP1:", "That is not a valid planet code. It starts with FGP1:"));
    }
  });
  a.updateUndoButtons();
}
class App {
  /** Einstellungen dieser Instanz (je Planet eigene; die Seite nutzt die gemeinsamen `S`). */
  constructor(device, S2 = S$1, kopflos = null) {
    this.device = device;
    this.S = S2;
    this.kopflos = kopflos;
    if (kopflos) this.offscreen = true;
    if (!this.offscreen) {
      this.format = navigator.gpu.getPreferredCanvasFormat();
      this.ctx = canvas.getContext("webgpu");
      this.ctx.configure({ device, format: this.format, alphaMode: "opaque" });
    }
    this.sampler = device.createSampler({ magFilter: "linear", minFilter: "linear", addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" });
    this.simBuf = device.createBuffer({ size: SIM_FLOATS * 4, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    this.renderBuf = device.createBuffer({ size: RENDER_FLOATS * 4, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    const C = GPUShaderStage.COMPUTE;
    this.computeLayout = device.createBindGroupLayout({
      entries: [
        { binding: 0, visibility: C, buffer: { type: "uniform" } },
        { binding: 1, visibility: C, sampler: { type: "filtering" } },
        { binding: 2, visibility: C, texture: { sampleType: "float", viewDimension: "cube" } },
        { binding: 3, visibility: C, texture: { sampleType: "float", viewDimension: "cube" } },
        { binding: 4, visibility: C, storageTexture: { access: "write-only", format: "rgba16float", viewDimension: "2d-array" } },
        { binding: 5, visibility: C, buffer: { type: "storage" } },
        { binding: 6, visibility: C, texture: { sampleType: "float", viewDimension: "2d-array" } },
        { binding: 7, visibility: C, texture: { sampleType: "float", viewDimension: "2d-array" } },
        { binding: 8, visibility: C, texture: { sampleType: "float", viewDimension: "cube" } },
        // Pflege-Ziel (felder.ts allocDye)
        { binding: 9, visibility: C, texture: { sampleType: "float", viewDimension: "2d-array" } }
        // Bandfarben-Tabelle über der Breite
      ]
    });
    this.buildPipes(false);
    const F = GPUShaderStage.FRAGMENT;
    this.renderPipeLayout = device.createPipelineLayout({ bindGroupLayouts: [device.createBindGroupLayout({
      entries: [
        { binding: 0, visibility: F, buffer: { type: "uniform" } },
        { binding: 1, visibility: F, sampler: { type: "filtering" } },
        { binding: 2, visibility: F, texture: { sampleType: "float", viewDimension: "cube" } },
        { binding: 3, visibility: F, texture: { sampleType: "float", viewDimension: "cube" } },
        { binding: 4, visibility: F, texture: { sampleType: "float", viewDimension: "cube" } },
        { binding: 5, visibility: F, texture: { sampleType: "float", viewDimension: "cube" } },
        { binding: 6, visibility: F, texture: { sampleType: "float", viewDimension: "2d-array" } },
        { binding: 8, visibility: F, texture: { sampleType: "float", viewDimension: "cube" } }
        // Helligkeit des Farbstoffs (darstellung.ts helligkeit)
      ]
    })] });
    this.sky = new Sky(device, kopflos ? 16 : isPhone ? 512 : 1024);
    if (!kopflos) this.sky.generate(String(this.S.seed) + this.S.preset);
    this.dummy = this.cubeField(8);
    this.zonal = device.createBuffer({ size: 128 * 2 * 4, usage: GPUBufferUsage.STORAGE });
    this.applyQuality(true);
    this.applyPreset();
    if (!kopflos) {
      this.buildUI();
      this.bindInput();
      this.remember();
    }
  }
  device;
  S;
  /** Eingebettet (Welt-Schicht): ohne Menü, Eingabe und eigene Leinwand; rendert in eine Textur der Größe `breite` × `hoehe`. */
  kopflos = null;
  /** Wo das Menü aufgebaut wird (Standard: `#panel-body` der Seite; eingebettet bestimmt die Welt den Platz). */
  menuWurzel = null;
  /** Kameraübergabe von außen (eingebettet): überschreibt die eigene Bahnkamera. */
  ansicht = null;
  // Testmodus #offscreen: rendert in eine Textur statt auf den Canvas (für Headless-Browser).
  testTakt = location.hash.startsWith("#offscreen");
  offscreen = this.testTakt;
  // Testmodus: #offscreen&warm=300 verkürzt das Vorrechnen (Software-Renderer sind langsam).
  warmSteps = Number(new URLSearchParams(location.hash.slice(1)).get("warm")) || WARM_STEPS;
  format = "rgba8unorm";
  target = null;
  ctx = null;
  sampler;
  simBuf;
  renderBuf;
  simData = new Float32Array(SIM_FLOATS);
  renderData = new Float32Array(RENDER_FLOATS);
  computeLayout;
  fluidModule;
  tracerModule;
  pipes = {};
  pipesBuilt = null;
  renderPipe;
  renderPipeLayout;
  renderKey = null;
  sky;
  // Grafik-Optionen (alle null/leer, solange sie aus sind)
  lauf = null;
  // Zusätze für das gerade gezeichnete Bild
  gfx = null;
  himmelPipe = null;
  geteilt = null;
  bindungen;
  vel = [];
  prs = [];
  aux;
  div;
  dye = [];
  /** Pflege-Ziel (Band-Mäander-Rauschen, Farbstoff-Auflösung/8) und Bandfarben-Tabelle (4096×1), jeden Schritt neu (sim.ts step). */
  ziel = null;
  lut = null;
  flow;
  dummy;
  parts;
  zonal;
  partCapacity = 0;
  vc = 0;
  pc = 0;
  dc = 0;
  preset = presets[0];
  storms = [];
  stepAcc = 0;
  needsDye = false;
  time = 0;
  frame = 0;
  spin = 0;
  runSeed = 0;
  // "Neu starten": neuer Lauf, gleicher Planet
  achieved = 1;
  // tatsächlich erreichter Zeitraffer
  needsInit = true;
  warm = 0;
  // Vorrechnen: Schritte pro Auftrag, so bemessen, dass ein Auftrag ~40 ms GPU-Zeit braucht.
  warmRate = 4;
  warmTotal = WARM_STEPS;
  stepMs = 0;
  // gemessene GPU-Zeit pro Simulationsschritt
  warmStart = 0;
  manualSkip = false;
  // Vorspulen per Knopf: volle Länge, keine Begrenzung der Ladezeit
  calibrated = false;
  downgrades = 0;
  renderScale = 1;
  // dynamische Render-Auflösung für ≥ 60 fps
  scaleAcc = 0;
  scaleFrames = 0;
  goodSeconds = 0;
  cam = { yaw: -0.35, pitch: 0.12, dist: 4.3 };
  dpr = 1.75;
  panel;
  /** Breite und Höhe des Bildes (Leinwand der Seite oder Textur der eingebetteten Instanz). */
  get W() {
    return this.kopflos ? this.kopflos.breite : canvas.width;
  }
  get H() {
    return this.kopflos ? this.kopflos.hoehe : canvas.height;
  }
  buildPipes(seamless) {
    return buildPipes(this, seamless);
  }
  buildRenderPipe() {
    return buildRenderPipe(this);
  }
  module(label, code) {
    return module$1(this, label, code);
  }
  cubeField(n) {
    return cubeField(this, n);
  }
  // ---------- Ressourcen passend zu den Reglern ----------
  applyQuality(fromUI) {
    return applyQuality(this, fromUI);
  }
  allocVel() {
    return allocVel(this);
  }
  memoryNote() {
    return memoryNote(this);
  }
  allocDye() {
    return allocDye(this);
  }
  allocParticles() {
    return allocParticles(this);
  }
  flowMode() {
    return flowMode(this);
  }
  lookMode() {
    return lookMode(this);
  }
  dir() {
    return dir(this);
  }
  randomOptions() {
    return randomOptions(this);
  }
  applyPreset() {
    return applyPreset(this);
  }
  usePreset(p) {
    return usePreset(this, p);
  }
  // ---------- Verlauf, Speichern, Planeten-Code ----------
  history = [];
  hIndex = -1;
  hTimer = 0;
  snapshot() {
    return snapshot(this);
  }
  remember() {
    return remember(this);
  }
  undo() {
    return undo(this);
  }
  redo() {
    return redo(this);
  }
  updateUndoButtons() {
    return updateUndoButtons(this);
  }
  restore(json) {
    return restore(this, json);
  }
  encode(json) {
    return encode(this, json);
  }
  decode(code) {
    return decode(this, code);
  }
  loadSaves() {
    return loadSaves();
  }
  storeSaves(list) {
    return storeSaves(this, list);
  }
  buildSaveSection() {
    return buildSaveSection(this);
  }
  jets = new Float32Array(TABLE);
  centre = [0.5, 0.5, 0.5];
  writeTables() {
    return writeTables(this);
  }
  camBody() {
    return camBody(this);
  }
  jetAt(latRad) {
    return jetAt(this, latRad);
  }
  // ---------- Uniforms ----------
  writeSim(dt, init = false) {
    return writeSim(this, dt, init);
  }
  activeStorms() {
    return activeStorms(this);
  }
  faceMainStorm() {
    return faceMainStorm(this);
  }
  updateStorms(dt) {
    return updateStorms(this, dt);
  }
  writeRender() {
    return writeRender(this);
  }
  // ---------- Compute-Helfer ----------
  bind(a, b, dst, buf = this.zonal) {
    return bind(this, a, b, dst, buf);
  }
  run2D(pass, pipe, a, b, dst) {
    return run2D(this, pass, pipe, a, b, dst);
  }
  initFields(enc, all) {
    return initFields(this, enc, all);
  }
  step(enc) {
    return step(this, enc);
  }
  // ---------- Hauptschleife ----------
  last = performance.now();
  grab = null;
  fpsNow = 0;
  frameCount() {
    return frameCount(this);
  }
  grabFrame() {
    return grabFrame(this);
  }
  filmstrip(o = {}) {
    return filmstrip(this, o);
  }
  recordFilmstrip() {
    return recordFilmstrip(this);
  }
  selftest() {
    return selftest(this);
  }
  runSelftest() {
    return runSelftest(this);
  }
  fpsAcc = 0;
  fpsFrames = 0;
  run() {
    return starteSchleife(this);
  }
  initIfNeeded() {
    return initIfNeeded(this);
  }
  // ---------- Modul „Zustand merken“ (IndexedDB, nur in diesem Browser) ----------
  restored = false;
  stateKey() {
    return stateKey(this);
  }
  db() {
    return db();
  }
  fieldsToKeep() {
    return fieldsToKeep(this);
  }
  readField(f) {
    return readField(this, f);
  }
  saveState() {
    return saveState(this);
  }
  loadState() {
    return loadState(this);
  }
  warmBatch() {
    return warmBatch(this);
  }
  calibrate() {
    return calibrate(this);
  }
  adaptScale(real) {
    return adaptScale(this, real);
  }
  dtStep() {
    return dtStep(this);
  }
  simStep(enc) {
    return simStep(this, enc);
  }
  submitStep() {
    return submitStep(this);
  }
  frameOnce(real) {
    return frameOnce(this, real);
  }
  targetView() {
    return targetView(this);
  }
  readRow(which, face, y) {
    return readRow(this, which, face, y);
  }
  capture() {
    return capture(this);
  }
  resize() {
    return resize(this);
  }
  // ---------- Bedienung ----------
  bindInput() {
    return bindInput(this);
  }
  zoom(f) {
    return zoom(this, f);
  }
  buildUI() {
    return buildUI(this);
  }
  formulaNote(f) {
    return formulaNote(this, f);
  }
  diagNote() {
    return diagNote();
  }
  applyStaticText() {
    return applyStaticText(this);
  }
  updateInfo() {
    return updateInfo(this);
  }
  updateVisibility() {
    return updateVisibility(this);
  }
  skip(seconds) {
    return skip(this, seconds);
  }
  buildToolbar() {
    return buildToolbar(this);
  }
  resetSettings() {
    return resetSettings(this);
  }
  toggleLang() {
    return toggleLang(this);
  }
  onChange(key) {
    return onChange(this, key);
  }
}
class GasInstanz {
  app;
  /** Vorrechnen fertig, Bilder sind nutzbar */
  bereit = false;
  seed = 0;
  /** was die Welt zuletzt eingestellt hat (Seed, Vorlage): Abweichung = der Nutzer hat im Menü etwas gewählt */
  gesetzt = { seed: 0, preset: "Zufall" };
  constructor(device, breite, hoehe) {
    this.app = new App(device, neueEinstellungen(), { breite, hoehe });
  }
  /** Planet aus dem Seed der Welt (gleiche Vorlage wie die gebackene Oberfläche: `randomPreset(seed)` mit Standardwahl). */
  setzePlanet(seed) {
    const a = this.app;
    this.seed = seed;
    this.bereit = false;
    a.S.preset = "Zufall";
    a.S.seed = seed >>> 0 || 1;
    a.applyPreset();
    this.gesetzt = { seed: a.S.seed, preset: a.S.preset };
  }
  /** Das Menü des Gasriesen (alle Regler) in `wurzel` aufbauen; null = entfernen. */
  menue(wurzel) {
    if (this.app.menuWurzel) this.app.menuWurzel.innerHTML = "";
    this.app.menuWurzel = wurzel;
    if (wurzel) this.app.buildUI();
  }
  setzeGroesse(breite, hoehe) {
    if (!this.app.kopflos) return;
    this.app.kopflos.breite = breite;
    this.app.kopflos.hoehe = hoehe;
  }
  get seedWert() {
    return this.seed;
  }
  merkeSeed(seed) {
    this.seed = seed;
  }
  /** Nach `restore`: die aktuelle Wahl gilt als von der Welt gesetzt. */
  abgleichen() {
    const S2 = this.app.S;
    this.gesetzt = { seed: S2.seed, preset: S2.preset };
    this.seed = S2.seed;
  }
  /** Im Menü wurde ein anderer Planet gewählt (Zufallsplanet, Vorlage): Auswahl zurückgeben (einmal), sonst null. */
  geaenderteWahl() {
    const S2 = this.app.S;
    if (S2.seed === this.gesetzt.seed && S2.preset === this.gesetzt.preset) return null;
    this.gesetzt = { seed: S2.seed, preset: S2.preset };
    return { seed: S2.seed, vorlage: S2.preset === "Zufall" ? void 0 : S2.preset };
  }
  /** Planeten-Code (wie „Planeten-Code kopieren“ auf der Seite des Gasriesen) aus einer Momentaufnahme. */
  planetenCode(snapshot2) {
    return this.app.encode(snapshot2);
  }
  /** Steckbrief des echt berechneten Planeten (Vorlage, Winde, Stürme, Rotation …) als Zeilen. */
  fakten() {
    const a = this.app, p = a.preset, f = p.facts;
    const z = [["Vorlage", a.S.preset === "Zufall" ? `Zufallsplanet (Seed ${a.S.seed})` : a.S.preset]];
    if (f) {
      z.push(["Durchmesser", `${f.diameterKm.toLocaleString("de-DE")} km (${(f.diameterKm / 12742).toFixed(1)}× Erde)`], ["Temperatur", `${f.tempC} °C (Wolkenobergrenze)`], ["Schwerkraft", `${f.gravity} m/s²`], ["Stärkste Winde", `${f.windMs} m/s`], ["Monde (Vorbild)", String(f.moons)]);
    }
    z.push(["Tag", `${p.rotationHours.toFixed(1)} h`], ["Achsneigung", `${p.tilt.toFixed(1)}°`], ["Abplattung", p.oblateness.toFixed(3)], ["Stürme", String(a.storms.length)], ["Ringe", p.rings ? "ja" : "nein"], ["Wolken", p.cloud]);
    return z;
  }
  /** Läuft nach einem Neustart im Menü wieder das Vorrechnen? Dann ist die Instanz nicht bereit. */
  pruefeNeustart() {
    const a = this.app;
    if (a.needsInit || a.needsDye || a.warm > 0) this.bereit = false;
  }
  /** Vorrechnen in kleinen Scheiben (höchstens `schritte` Simulationsschritte je Aufruf). Gibt true zurück, sobald fertig. */
  vorrechnen(schritte = 8) {
    schritte = Math.max(1, Math.round(schritte * (128 / this.app.S.velRes) ** 2));
    const a = this.app;
    a.initIfNeeded();
    if (a.warm > 0) {
      const n = Math.min(a.warm, schritte);
      for (let k = 0; k < n; k++) a.submitStep();
      a.warm -= n;
      if (a.warm === 0) this.bereit = true;
    } else this.bereit = true;
    return this.bereit;
  }
  /** Rechnet `real` Sekunden Strömung weiter und zeichnet aus der Sicht der Welt; Rückgabe: Textur (premultipliziertes RGBA). */
  zeichne(ansicht, real, bildzeit = real) {
    const a = this.app;
    a.ansicht = ansicht;
    a.stepMs = Math.min(40, Math.max(0.5, (a.stepMs || 2) * (bildzeit > 0.022 ? 1.25 : 0.985)));
    a.frameOnce(real);
    return a.target;
  }
  zerstoeren() {
    this.app.target?.destroy();
  }
}
class ArghKern extends GasInstanz {
  /** Rechnet `real` Sekunden weiter (Rechenschritte wie in frameOnce) und gibt den Farbstoff zurück, den die Darstellung zeigen darf (Würfelkarte rgba16float). */
  schritt(real, bildzeit = real) {
    const app = this.app;
    app.stepMs = Math.min(40, Math.max(0.5, (app.stepMs || 2) * (bildzeit > 0.022 ? 1.25 : 0.985)));
    app.initIfNeeded();
    if (!app.S.fxSimSplit) verteilenAus(app);
    else if (app.S.paused) abschliessen(app);
    let flowSrc = app.flowMode() === "fluid" ? app.vel[app.vc] : app.flow;
    if (!app.S.paused) {
      app.stepAcc += real * 60 * Math.max(1, app.S.timeScale) / takt(app.S);
      const cap = Math.max(1, Math.min(64, Math.floor(12 / Math.max(app.stepMs, 0.1))));
      const n = Math.min(Math.floor(app.stepAcc), cap);
      app.stepAcc = Math.min(app.stepAcc - n, 2);
      if (app.S.fxSimSplit) {
        verteilt(app, n);
        flowSrc = app.flowMode() === "fluid" ? app.vel[app.vc] : app.flow;
      } else for (let k = 0; k < n; k++) flowSrc = app.submitStep();
    }
    return gezeigt(app, flowSrc).dye;
  }
}
export {
  ArghKern,
  neueEinstellungen
};
