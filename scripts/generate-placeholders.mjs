// Generates the placeholder drawings in /public/diagrams and the contour
// texture in /public/textures. Run:  node scripts/generate-placeholders.mjs
// Real drawings simply overwrite these files (or point content at new ones).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const W = 1600;
const H = 1100;
const C = {
  paper: "#F6EEE1",
  ink: "#2B1B18",
  line: "#2B1B1833",
  terracotta: "#C47750",
  candle: "#D9A441",
  sage: "#8F9773",
  rose: "#D99A86",
  stone: "#8C7B6B",
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Helvetica, Arial, sans-serif";

// deterministic pseudo-random
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const text = (x, y, s, { size = 18, fill = C.ink, anchor = "middle", font = SANS, weight = 400, ls = 0, style = "" } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" letter-spacing="${ls}" ${style}>${s}</text>`;

function frame(title, file, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.ink}" stroke-opacity=".05"/></pattern>
  <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker>
</defs>
<rect width="${W}" height="${H}" fill="${C.paper}"/>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<rect x="30" y="30" width="${W - 60}" height="${H - 60}" fill="none" stroke="${C.ink}" stroke-opacity=".5" stroke-width="1.5"/>
${body}
<g transform="translate(${W - 470} ${H - 150})">
  <rect width="440" height="120" fill="${C.paper}" stroke="${C.ink}" stroke-opacity=".5"/>
  <line x1="0" y1="44" x2="440" y2="44" stroke="${C.ink}" stroke-opacity=".3"/>
  ${text(20, 30, "CASITA", { anchor: "start", font: SERIF, size: 22, ls: 4 })}
  ${text(420, 30, "PLACEHOLDER DRAWING", { anchor: "end", size: 12, ls: 2, fill: C.terracotta, weight: 700 })}
  ${text(20, 76, title, { anchor: "start", font: SERIF, size: 24, style: 'font-style="italic"' })}
  ${text(20, 102, `Replace /public/diagrams/${file}`, { anchor: "start", size: 13, fill: C.stone })}
</g>
<g transform="translate(90 ${H - 110})" stroke="${C.ink}" fill="none">
  <circle r="26" stroke-opacity=".5"/><path d="M0 -22 L7 8 L0 3 L-7 8Z" fill="${C.ink}"/>
  ${text(0, -34, "N", { size: 14, weight: 700 })}
</g>
<g transform="translate(150 ${H - 92})">
  ${[0, 1, 2, 3].map((i) => `<rect x="${i * 40}" y="0" width="40" height="8" fill="${i % 2 ? C.paper : C.ink}" stroke="${C.ink}"/>`).join("")}
  ${text(0, 28, "0", { size: 12 })}${text(160, 28, "[scale]", { size: 12 })}
</g>
</svg>`;
}

function save(file, svg) {
  const p = join(root, "diagrams", file);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, svg);
}

// ── Zoning ───────────────────────────────────────────────────────
function zoning(file, title, variant = 0) {
  const zones = [
    { x: 140, y: 120, w: 520, h: 360, c: C.terracotta, n: "PUBLIC ZONE", s: "[Arrival · Reception · Gathering]" },
    { x: 660, y: 120, w: 460, h: 520, c: C.candle, n: "SHARED ZONE", s: "[Workshops · Play · Dining]" },
    { x: 1120, y: 120, w: 340, h: 380, c: C.sage, n: "PRIVATE ZONE", s: "[Sessions · Rest · Suites]" },
    { x: 140, y: 480, w: 520, h: 330, c: C.rose, n: "OUTDOOR / COURT", s: "[Garden · Courtyard]" },
    { x: 1120, y: 500, w: 340, h: 310, c: C.stone, n: "SERVICE ZONE", s: "[Staff · Storage · Utility]" },
    { x: 660, y: 640, w: 460, h: 170, c: C.sage, n: "QUIET ZONE", s: "[Reflection · Library]" },
  ];
  if (variant) zones.reverse().forEach((z, i) => (z.c = [C.sage, C.candle, C.terracotta, C.rose, C.stone, C.candle][i]));
  const body = zones
    .map(
      (z) => `<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" fill="${z.c}" fill-opacity=".28" stroke="${z.c}" stroke-width="2"/>
      <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-opacity=".85"/>
      ${text(z.x + z.w / 2, z.y + z.h / 2 - 6, z.n, { size: 22, weight: 700, ls: 3 })}
      ${text(z.x + z.w / 2, z.y + z.h / 2 + 24, z.s, { size: 16, fill: C.stone, font: SERIF, style: 'font-style="italic"' })}`,
    )
    .join("");
  const legend = [
    [C.terracotta, "Public"],
    [C.candle, "Shared"],
    [C.sage, "Private / Quiet"],
    [C.rose, "Outdoor"],
    [C.stone, "Service"],
  ]
    .map(([c, n], i) => `<rect x="${140 + i * 190}" y="860" width="22" height="22" fill="${c}" fill-opacity=".6"/>${text(172 + i * 190, 877, n, { anchor: "start", size: 15 })}`)
    .join("");
  save(file, frame(title, file, body + legend));
}

// ── Bubble ───────────────────────────────────────────────────────
function bubble(file) {
  const nodes = [
    [420, 330, 120, C.terracotta, "A"],
    [720, 260, 90, C.terracotta, "B"],
    [820, 520, 150, C.candle, "C"],
    [520, 640, 100, C.candle, "D"],
    [1100, 380, 110, C.candle, "E"],
    [1180, 660, 95, C.sage, "F"],
    [1340, 500, 70, C.sage, "G"],
    [300, 820, 70, C.stone, "H"],
  ];
  const links = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [3, 7], [0, 3], [4, 6]];
  const body =
    links.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${C.ink}" stroke-width="${a + b > 6 ? 2 : 5}" stroke-opacity=".5"/>`).join("") +
    nodes
      .map(
        ([x, y, r, c, n]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".3" stroke="${c}" stroke-width="2.5"/>
      ${text(x, y - 4, `SPACE ${n}`, { size: 18, weight: 700, ls: 2 })}${text(x, y + 22, "[name · area]", { size: 15, fill: C.stone, font: SERIF, style: 'font-style="italic"' })}`,
      )
      .join("");
  save(file, frame("Bubble diagram", file, body));
}

// ── Adjacency matrix ─────────────────────────────────────────────
function matrix(file) {
  const n = 8;
  const cell = 62;
  const ox = 640;
  const oy = 160;
  const names = "ABCDEFGH".split("");
  let body = names.map((s, i) => text(ox - 20, oy + i * cell + cell / 2 + 6, `[Space ${s}]`, { anchor: "end", size: 20, font: SERIF })).join("");
  const sym = (w, x, y) =>
    w === 2
      ? `<circle cx="${x}" cy="${y}" r="14" fill="${C.terracotta}"/>`
      : w === 1
        ? `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${C.terracotta}" stroke-width="3"/>`
        : w === -1
          ? `<path d="M${x - 10} ${y - 10}L${x + 10} ${y + 10}M${x + 10} ${y - 10}L${x - 10} ${y + 10}" stroke="${C.ink}" stroke-width="3"/>`
          : "";
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      if (j <= i) continue;
      const x = ox + (j - 1) * cell;
      const y = oy + i * cell;
      const w = [2, 1, 0, -1, 2, 0, 1][Math.floor(rnd() * 7)];
      body += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="none" stroke="${C.ink}" stroke-opacity=".35"/>${sym(w, x + cell / 2, y + cell / 2)}`;
    }
  names.slice(1).forEach((s, j) => (body += text(ox + j * cell + cell / 2, oy - 18, s, { size: 18, weight: 700 })));
  const legend = [
    [2, "Essential"],
    [1, "Desirable"],
    [0, "Neutral"],
    [-1, "Keep apart"],
  ]
    .map(([w, l], i) => `<rect x="${ox + i * 170}" y="${oy + n * cell + 40}" width="40" height="40" fill="none" stroke="${C.ink}" stroke-opacity=".35"/>${sym(w, ox + i * 170 + 20, oy + n * cell + 60)}${text(ox + i * 170 + 52, oy + n * cell + 66, l, { anchor: "start", size: 16 })}`)
    .join("");
  save(file, frame("Adjacency matrix", file, body + legend));
}

// ── Adjacency web ────────────────────────────────────────────────
function web(file) {
  const cx = 800;
  const cy = 500;
  const R = 330;
  const pts = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  const cols = [C.terracotta, C.terracotta, C.candle, C.candle, C.candle, C.sage, C.sage, C.stone];
  let body = "";
  for (let i = 0; i < 8; i++)
    for (let j = i + 1; j < 8; j++) {
      const r = rnd();
      if (r < 0.45) continue;
      body += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="${r > 0.8 ? C.terracotta : C.ink}" stroke-width="${r > 0.8 ? 5 : 1.5}" stroke-opacity="${r > 0.8 ? 0.8 : 0.4}" ${r < 0.55 ? 'stroke-dasharray="8 8"' : ""}/>`;
    }
  body += pts
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="58" fill="${C.paper}" stroke="${cols[i]}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="58" fill="${cols[i]}" fill-opacity=".25"/>${text(x, y + 7, `[${"ABCDEFGH"[i]}]`, { size: 22, font: SERIF })}`)
    .join("");
  body += `<circle cx="${cx}" cy="${cy}" r="90" fill="${C.candle}" fill-opacity=".2" stroke="${C.candle}" stroke-dasharray="4 6" stroke-width="2"/>${text(cx, cy + 6, "[Heart]", { size: 22, font: SERIF, style: 'font-style="italic"' })}`;
  save(file, frame("Adjacency web", file, body));
}

// ── Plan helpers ─────────────────────────────────────────────────
const rooms = [
  { x: 160, y: 140, w: 400, h: 300, n: "[Room 01]" },
  { x: 560, y: 140, w: 300, h: 300, n: "[Room 02]" },
  { x: 860, y: 140, w: 300, h: 300, n: "[Room 03]" },
  { x: 1160, y: 140, w: 300, h: 300, n: "[Room 04]" },
  { x: 160, y: 440, w: 400, h: 380, n: "[Room 05]" },
  { x: 560, y: 440, w: 600, h: 380, n: "[Courtyard]", court: true },
  { x: 1160, y: 440, w: 300, h: 200, n: "[Room 06]" },
  { x: 1160, y: 640, w: 300, h: 180, n: "[Room 07]" },
];
function planBase(furnish = false, label = true) {
  let s = rooms
    .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${r.court ? C.sage : "none"}" fill-opacity="${r.court ? 0.18 : 0}" stroke="${C.ink}" stroke-width="${r.court ? 2 : 9}" ${r.court ? 'stroke-dasharray="10 8"' : ""}/>`)
    .join("");
  // door openings + swings
  const doors = [
    [430, 440, "h"], [700, 440, "h"], [990, 440, "h"], [1290, 440, "h"], [560, 300, "v"], [860, 300, "v"], [1160, 540, "v"], [1160, 730, "v"], [560, 620, "v"], [300, 820, "h"],
  ];
  s += doors
    .map(([x, y, o]) =>
      o === "h"
        ? `<rect x="${x}" y="${y - 7}" width="60" height="14" fill="${C.paper}"/><path d="M${x} ${y} A60 60 0 0 1 ${x + 60} ${y - 60} M${x} ${y} L${x} ${y - 60}" stroke="${C.ink}" stroke-width="1.5" fill="none"/>`
        : `<rect x="${x - 7}" y="${y}" width="14" height="60" fill="${C.paper}"/><path d="M${x} ${y} A60 60 0 0 0 ${x + 60} ${y + 60} M${x} ${y} L${x + 60} ${y}" stroke="${C.ink}" stroke-width="1.5" fill="none"/>`,
    )
    .join("");
  if (label) s += rooms.map((r) => text(r.x + r.w / 2, r.y + r.h / 2 + 6, r.n, { size: 20, font: SERIF, style: 'font-style="italic"' })).join("");
  if (furnish) {
    const f = [];
    f.push(`<rect x="210" y="190" width="220" height="80" rx="10"/><rect x="230" y="300" width="160" height="90" rx="6"/>`);
    f.push(`<circle cx="710" cy="290" r="70"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${710 + 100 * Math.cos(i)}" cy="${290 + 100 * Math.sin(i)}" r="18"/>`).join("")}`);
    f.push(`<rect x="900" y="180" width="140" height="200"/><rect x="1060" y="190" width="70" height="50"/>`);
    f.push(`<rect x="1200" y="180" width="140" height="200"/><rect x="1360" y="190" width="70" height="50"/>`);
    f.push(`<rect x="200" y="490" width="320" height="70"/><rect x="200" y="600" width="140" height="140" rx="70"/><rect x="380" y="640" width="140" height="120"/>`);
    f.push(`<ellipse cx="860" cy="630" rx="140" ry="90"/><circle cx="700" cy="530" r="30"/><circle cx="1020" cy="740" r="30"/>`);
    f.push(`<rect x="1200" y="480" width="220" height="60"/><rect x="1200" y="680" width="100" height="100"/>`);
    s += `<g fill="${C.terracotta}" fill-opacity=".18" stroke="${C.terracotta}" stroke-width="2">${f.join("")}</g>`;
  }
  return s;
}
const dim = (x1, y, x2, label) =>
  `<g stroke="${C.ink}" stroke-opacity=".6"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y - 10}" x2="${x1}" y2="${y + 10}"/><line x1="${x2}" y1="${y - 10}" x2="${x2}" y2="${y + 10}"/></g>${text((x1 + x2) / 2, y - 10, label, { size: 14 })}`;

function circulation(file) {
  const path = (d, c, dash = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" ${dash} marker-end="url(#arr)"/>`;
  const body =
    planBase(false, false) +
    path("M330 900 L330 650 L700 650 L860 560 L1010 330", C.terracotta) +
    path("M860 560 L1310 540 L1310 300", C.terracotta, 'stroke-dasharray="2 12"') +
    path("M1500 760 L1310 730 L1010 760 L700 760", C.stone, 'stroke-dasharray="16 10"') +
    path("M330 650 L330 300 L700 300", C.sage) +
    [[C.terracotta, "Family route"], [C.sage, "Children / play route"], [C.stone, "Staff & service"]]
      .map(([c, l], i) => `<line x1="${170 + i * 260}" y1="880" x2="${220 + i * 260}" y2="880" stroke="${c}" stroke-width="6"/>${text(232 + i * 260, 886, l, { anchor: "start", size: 15 })}`)
      .join("");
  save(file, frame("Circulation diagram", file, body));
}

function relationships(file) {
  const levels = [
    { y: 220, n: "[Upper level]", items: ["[Space]", "[Space]", "[Space]"] },
    { y: 470, n: "[Ground level]", items: ["[Space]", "[Heart]", "[Space]", "[Space]"] },
    { y: 720, n: "[Garden]", items: ["[Outdoor]", "[Outdoor]"] },
  ];
  let body = "";
  const pos = [];
  levels.forEach((l) => {
    body += `<line x1="140" y1="${l.y + 70}" x2="1460" y2="${l.y + 70}" stroke="${C.ink}" stroke-width="2"/>${text(150, l.y - 60, l.n, { anchor: "start", size: 14, weight: 700, ls: 3 })}`;
    l.items.forEach((s, i) => {
      const x = 300 + i * (1000 / Math.max(1, l.items.length - 1 || 1));
      const heart = s === "[Heart]";
      pos.push([x, l.y]);
      body += `<rect x="${x - 110}" y="${l.y - 50}" width="220" height="100" rx="${heart ? 50 : 4}" fill="${heart ? C.candle : C.sage}" fill-opacity=".25" stroke="${heart ? C.candle : C.ink}" stroke-width="2"/>${text(x, l.y + 7, s, { size: 20, font: SERIF, style: 'font-style="italic"' })}`;
    });
  });
  const vis = [[0, 4], [1, 4], [2, 4], [4, 7], [3, 7], [5, 8]];
  body += vis.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1] + 50}" x2="${pos[b][0]}" y2="${pos[b][1] - 50}" stroke="${C.terracotta}" stroke-width="2.5" stroke-dasharray="8 8"/>`).join("");
  body += `<line x1="170" y1="900" x2="230" y2="900" stroke="${C.terracotta}" stroke-width="2.5" stroke-dasharray="8 8"/>${text(242, 906, "Visual connection", { anchor: "start", size: 15 })}`;
  save(file, frame("Spatial relationships", file, body));
}

function conceptual(file) {
  const blobs = [
    [460, 380, 240, 170, C.terracotta, "[Welcome]"],
    [820, 560, 230, 210, C.candle, "[Heart]"],
    [1170, 360, 200, 150, C.sage, "[Retreat]"],
    [500, 760, 200, 110, C.rose, "[Play]"],
    [1160, 760, 210, 120, C.sage, "[Reflect]"],
  ];
  const body =
    blobs
      .map(([x, y, rx, ry, c, n]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>${text(x, y + 10, n, { size: 30, font: SERIF, style: 'font-style="italic"' })}`)
      .join("") +
    `<path d="M460 380 C620 420 680 520 820 560 C960 600 1040 420 1170 360 M820 560 C720 680 600 720 500 760 M820 560 C940 700 1040 740 1160 760" fill="none" stroke="${C.ink}" stroke-width="2" stroke-opacity=".6"/>`;
  save(file, frame("Conceptual layout", file, body));
}

function floor(file, title, variant) {
  let body = planBase(false, true);
  if (variant) body = body.replaceAll("[Room 0", "[Room 1");
  body += dim(160, 100, 1460, "[overall dimension]") + `<rect x="1460" y="300" width="0" height="0"/>`;
  body += `<g stroke="${C.terracotta}" stroke-width="2"><line x1="120" y1="640" x2="1500" y2="640" stroke-dasharray="30 8 4 8"/></g>${text(110, 630, "A", { size: 22, weight: 700, fill: C.terracotta })}${text(1510, 630, "A", { size: 22, weight: 700, fill: C.terracotta })}`;
  save(file, frame(title, file, body));
}

function furniture(file) {
  save(file, frame("Furniture layout", file, planBase(true, true)));
}

function detail(file) {
  let body = `<rect x="260" y="160" width="1000" height="680" fill="none" stroke="${C.ink}" stroke-width="12"/>`;
  body += `<g fill="${C.terracotta}" fill-opacity=".16" stroke="${C.terracotta}" stroke-width="2">
    <rect x="320" y="220" width="420" height="120" rx="12"/><rect x="360" y="380" width="300" height="180" rx="8"/>
    <circle cx="1000" cy="420" r="130"/><rect x="1120" y="200" width="100" height="600"/>
    <path d="M320 840 v-160 a120 120 0 0 1 240 0 v160" fill="none"/></g>`;
  body += `<g stroke="${C.ink}" stroke-opacity=".25">${Array.from({ length: 24 }, (_, i) => `<line x1="${280 + i * 40}" y1="600" x2="${280 + i * 40}" y2="820"/>`).join("")}</g>`;
  body += dim(260, 120, 1260, "[width]") + dim(260, 890, 760, "[dimension]") + dim(760, 890, 1260, "[dimension]");
  body += [[540, 280, "[Built-in seat]"], [510, 470, "[Table]"], [1000, 425, "[Activity zone]"], [1170, 500, "[Storage]"], [440, 760, "[Arched niche]"]]
    .map(([x, y, s]) => text(x, y, s, { size: 18, font: SERIF, style: 'font-style="italic"' }))
    .join("");
  save(file, frame("Detailed plan", file, body));
}

// A generic building section: two storeys, a pitched tiled roof and a
// courtyard void. Every label is a placeholder.
function section(file, title, variant = 0) {
  const g0 = 820; // ground line
  const l1 = 560; // first floor
  const eave = 330;
  const x0 = 220;
  const x1 = 1380;
  const court = variant ? [700, 900] : [620, 820];
  let body = "";
  // ground + hatch
  body += `<path d="M120 ${g0} H1480" stroke="${C.ink}" stroke-width="3"/>`;
  body += `<g stroke="${C.ink}" stroke-opacity=".3">${Array.from({ length: 34 }, (_, i) => `<line x1="${130 + i * 40}" y1="${g0 + 4}" x2="${110 + i * 40}" y2="${g0 + 24}"/>`).join("")}</g>`;
  // slabs + walls (cut elements, poché)
  body += `<g fill="${C.ink}">
    <rect x="${x0}" y="${eave}" width="18" height="${g0 - eave}"/><rect x="${x1 - 18}" y="${eave}" width="18" height="${g0 - eave}"/>
    <rect x="${x0}" y="${l1}" width="${court[0] - x0}" height="14"/><rect x="${court[1]}" y="${l1}" width="${x1 - court[1]}" height="14"/>
    <rect x="${x0}" y="${g0 - 14}" width="${x1 - x0}" height="14"/>
  </g>`;
  // roof
  body += `<path d="M${x0 - 60} ${eave + 10} L${(x0 + x1) / 2} ${eave - 150} L${x1 + 60} ${eave + 10}" fill="${C.terracotta}" fill-opacity=".22" stroke="${C.terracotta}" stroke-width="4"/>`;
  // courtyard void, arched openings, balcony
  body += `<rect x="${court[0]}" y="${eave + 20}" width="${court[1] - court[0]}" height="${g0 - eave - 34}" fill="${C.sage}" fill-opacity=".14"/>`;
  body += `<g fill="none" stroke="${C.ink}" stroke-width="2">
    ${[x0 + 120, x1 - 260].map((x) => `<path d="M${x} ${g0 - 14} v-110 a50 50 0 0 1 100 0 v110"/>`).join("")}
    ${[x0 + 140, x1 - 240].map((x) => `<rect x="${x}" y="${l1 - 170}" width="60" height="120"/>`).join("")}
    <path d="M${x0 - 40} ${l1} h40 M${x0 - 40} ${l1 - 46} h40 v46" />
  </g>`;
  // people for scale
  body += `<g fill="${C.stone}" fill-opacity=".55">${[[court[0] + 40, g0 - 14], [court[0] + 90, g0 - 14], [x1 - 380, l1]].map(([x, y]) => `<circle cx="${x}" cy="${y - 150}" r="11"/><rect x="${x - 11}" y="${y - 136}" width="22" height="122" rx="9"/>`).join("")}</g>`;
  // levels
  body += [[g0, "[+0.00]"], [l1, "[+ first floor]"], [eave, "[+ eaves]"]]
    .map(([y, s]) => `<path d="M1400 ${y} h60" stroke="${C.terracotta}" stroke-width="2"/>${text(1470, y + 6, s, { anchor: "start", size: 15, fill: C.terracotta })}`)
    .join("");
  body += [[x0 + 210, l1 + 140, "[Space]"], [x1 - 240, l1 + 140, "[Space]"], [(court[0] + court[1]) / 2, l1 - 20, "[Courtyard]"], [x0 + 210, eave + 120, "[Space]"], [x1 - 240, eave + 120, "[Space]"]]
    .map(([x, y, s]) => text(x, y, s, { size: 20, font: SERIF, style: 'font-style="italic"' }))
    .join("");
  body += text(800, 120, variant ? "SECTION B–B" : "SECTION A–A", { size: 16, ls: 4, weight: 700 });
  save(file, frame(title, file, body));
}

function conceptDev(file) {
  const steps = [
    `<circle r="110" fill="${C.candle}" fill-opacity=".25" stroke="${C.candle}" stroke-width="3"/>`,
    `<path d="M-110 120 V0 A110 110 0 0 1 110 0 V120Z" fill="${C.rose}" fill-opacity=".3" stroke="${C.terracotta}" stroke-width="3"/>`,
    `<path d="M-130 120 V-20 L0 -130 L130 -20 V120Z" fill="${C.sage}" fill-opacity=".25" stroke="${C.ink}" stroke-width="3"/><path d="M-40 120 V40 A40 40 0 0 1 40 40 V120" fill="none" stroke="${C.ink}" stroke-width="3"/>`,
    `<g stroke="${C.ink}" stroke-width="3" fill="${C.terracotta}" fill-opacity=".15"><rect x="-140" y="-120" width="120" height="110"/><rect x="20" y="-120" width="120" height="110"/><rect x="-140" y="10" width="280" height="110"/></g><circle r="34" fill="${C.candle}" fill-opacity=".6"/>`,
  ];
  const labels = ["[Idea]", "[Form]", "[House]", "[Plan]"];
  const body = steps
    .map((s, i) => `<g transform="translate(${260 + i * 360} 470)">${s}</g>${text(260 + i * 360, 680, labels[i], { size: 30, font: SERIF, style: 'font-style="italic"' })}${text(260 + i * 360, 720, "[describe this step]", { size: 16, fill: C.stone })}${i < 3 ? `<line x1="${400 + i * 360}" y1="470" x2="${480 + i * 360}" y2="470" stroke="${C.ink}" stroke-width="2" marker-end="url(#arr)"/>` : ""}`)
    .join("");
  save(file, frame("Concept development", file, body));
}

function conceptTrans(file) {
  const rows = ["The living house", "The doors", "The courtyard", "The candle", "The cracks"];
  const body =
    text(420, 150, "IN THE FILM", { size: 16, weight: 700, ls: 4, fill: C.terracotta }) +
    text(1180, 150, "IN THE SPACE", { size: 16, weight: 700, ls: 4, fill: C.terracotta }) +
    rows
      .map((r, i) => {
        const y = 240 + i * 135;
        return `${text(420, y, r, { size: 34, font: SERIF })}<line x1="640" y1="${y - 10}" x2="960" y2="${y - 10}" stroke="${C.ink}" stroke-dasharray="4 8" stroke-width="2" marker-end="url(#arr)"/>${text(1180, y, "[design translation]", { size: 30, font: SERIF, fill: C.stone, style: 'font-style="italic"' })}`;
      })
      .join("");
  save(file, frame("From film to space", file, body));
}

function caseZoning(file) {
  zoning(file, "Case study — zoning analysis", 1);
}
function frameCirc(file) {
  const path = (d, c, dash = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" ${dash} marker-end="url(#arr)"/>`;
  return frame(
    "Case study — circulation",
    file,
    planBase(false, false) + path("M330 900 L330 650 L860 650 L1010 330", C.terracotta) + path("M1500 760 L1310 730 L700 760", C.stone, 'stroke-dasharray="16 10"'),
  );
}

// ── Contour texture (site-survey lines) ──────────────────────────
function contours() {
  const lines = [];
  for (let k = 0; k < 26; k++) {
    let d = "";
    const base = k * 36;
    for (let x = 0; x <= 900; x += 30) {
      const y = base + Math.sin(x / 120 + k * 0.6) * 22 + Math.sin(x / 47 + k) * 8;
      d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)} `;
    }
    lines.push(`<path d="${d}" fill="none" stroke="#3A2A20" stroke-opacity=".07" stroke-width="1"/>`);
  }
  const p = join(root, "textures", "contours.svg");
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 936" width="900" height="936">${lines.join("")}</svg>`);
}

zoning("zoning.svg", "Functional zoning — ground");
zoning("zoning-upper.svg", "Functional zoning — upper", 1);
bubble("bubble.svg");
matrix("adjacency-matrix.svg");
web("adjacency-web.svg");
circulation("circulation.svg");
relationships("spatial-relationships.svg");
conceptual("conceptual-layout.svg");
floor("floor-plan-ground.svg", "Ground floor plan", 0);
floor("floor-plan-first.svg", "First floor plan", 1);
furniture("furniture-layout.svg");
detail("detail-plan.svg");
section("section-aa.svg", "Section A–A", 0);
section("section-bb.svg", "Section B–B", 1);
conceptDev("concept-development.svg");
conceptTrans("concept-translation.svg");
caseZoning("case-zoning.svg");
save("case-circulation.svg", frameCirc("case-circulation.svg"));
contours();
console.log("Placeholder drawings written to public/diagrams and public/textures");
