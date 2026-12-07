/**
 * Tiny seeded random generator. The illustrations scatter flowers and
 * leaves "randomly", but the scatter must be identical on the server and
 * in the browser, so every scatter is driven by a fixed seed.
 */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Bougainvillea bract colours: burgundy through to a soft rose */
export const bloomColors = ["#722f3e", "#8e3a4f", "#a8475d", "#b85a6e", "#c9727f", "#d99a86"];
export const leafColors = ["#68734b", "#57613d", "#7b8659", "#4b5434"];

export type Bloom = { x: number; y: number; r: number; rot: number; c: string; leaf: boolean };

/**
 * Scatter a cluster of bougainvillea bracts (and a few leaves) inside an
 * ellipse. Values are rounded so the server and browser markup match.
 */
export function cluster(cx: number, cy: number, rx: number, ry: number, n: number, seed: number, scale = 1): Bloom[] {
  const r = seeded(seed);
  const out: Bloom[] = [];
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const leaf = r() < 0.28;
    out.push({
      x: Math.round((cx + Math.cos(a) * rx * d) * 10) / 10,
      y: Math.round((cy + Math.sin(a) * ry * d) * 10) / 10,
      r: Math.round((leaf ? 5 + r() * 4 : 3.2 + r() * 3.6) * scale * 10) / 10,
      rot: Math.round(r() * 360),
      c: leaf ? leafColors[Math.floor(r() * leafColors.length)] : bloomColors[Math.floor(r() * bloomColors.length)],
      leaf,
    });
  }
  // leaves first so the flowers sit on top
  return out.sort((p, q) => Number(q.leaf) - Number(p.leaf));
}

/** One bract: a soft rounded triangle. One leaf: a pointed ellipse. */
export function bloomPath(b: Bloom) {
  if (b.leaf) {
    const l = b.r * 1.5;
    return `M0 ${-l} Q ${l * 0.55} 0 0 ${l} Q ${-l * 0.55} 0 0 ${-l} Z`;
  }
  const s = b.r;
  return `M0 ${-s} Q ${s * 0.95} ${-s * 0.2} ${s * 0.85} ${s * 0.55} Q 0 ${s * 0.95} ${-s * 0.85} ${s * 0.55} Q ${-s * 0.95} ${-s * 0.2} 0 ${-s} Z`;
}
