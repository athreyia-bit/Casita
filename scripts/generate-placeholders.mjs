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

// Zoning, bubble diagrams and the adjacency matrix are the student's own
// drawings (public/diagrams/*.jpg), so they are no longer generated here.
caseZoning("case-zoning.svg");
save("case-circulation.svg", frameCirc("case-circulation.svg"));
contours();
console.log("Placeholder drawings written to public/diagrams and public/textures");
