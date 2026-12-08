import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

const cache = new Map<string, CanvasTexture>();

function canvasTexture(key: string, size: number, draw: (g: CanvasRenderingContext2D, size: number) => void, srgb = true) {
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!, size);
  const tex = new CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  if (srgb) tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

/**
 * Woven cane: flat strands passing over and under one another, with open
 * gaps between them (transparent), so light leaks through the weave.
 */
export function caneWeave(tone = "#c89a5b") {
  return canvasTexture(`cane-${tone}`, 256, (g, n) => {
    g.clearRect(0, 0, n, n);
    const cells = 8;
    const cell = n / cells;
    const strand = cell * 0.62;
    const pad = (cell - strand) / 2;
    for (let i = 0; i < cells; i++) {
      for (let j = 0; j < cells; j++) {
        const over = (i + j) % 2 === 0;
        const x = i * cell;
        const y = j * cell;
        // the strand on top in this cell is drawn last, slightly lighter
        const draw = (horizontal: boolean, light: boolean) => {
          const grad = horizontal ? g.createLinearGradient(0, y + pad, 0, y + pad + strand) : g.createLinearGradient(x + pad, 0, x + pad + strand, 0);
          grad.addColorStop(0, light ? "#e2bf86" : "#a97a42");
          grad.addColorStop(0.5, light ? tone : "#b88a50");
          grad.addColorStop(1, light ? "#a97a42" : "#8a6234");
          g.fillStyle = grad;
          if (horizontal) g.fillRect(x - 1, y + pad, cell + 2, strand);
          else g.fillRect(x + pad, y - 1, strand, cell + 2);
        };
        draw(!over, false);
        draw(over, true);
      }
    }
  });
}

/** Soft lime-plaster mottling, used as a bump map for textured plaster */
export function plasterBump() {
  return canvasTexture(
    "plaster",
    256,
    (g, n) => {
      g.fillStyle = "#808080";
      g.fillRect(0, 0, n, n);
      let seed = 7;
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let k = 0; k < 2600; k++) {
        const r = 2 + rand() * 9;
        const v = Math.round(110 + rand() * 40);
        g.fillStyle = `rgba(${v},${v},${v},0.18)`;
        g.beginPath();
        g.arc(rand() * n, rand() * n, r, 0, Math.PI * 2);
        g.fill();
      }
    },
    false,
  );
}

/** Handmade terracotta tiles with slight colour variation between them */
export function terracottaTiles() {
  return canvasTexture("terracotta", 256, (g, n) => {
    const cells = 4;
    const c = n / cells;
    let seed = 3;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    g.fillStyle = "#d8c3a5";
    g.fillRect(0, 0, n, n);
    for (let i = 0; i < cells; i++)
      for (let j = 0; j < cells; j++) {
        const l = 0.86 + rand() * 0.22;
        g.fillStyle = `rgb(${Math.round(196 * l)},${Math.round(119 * l)},${Math.round(80 * l)})`;
        g.fillRect(i * c + 3, j * c + 3, c - 6, c - 6);
      }
  });
}
