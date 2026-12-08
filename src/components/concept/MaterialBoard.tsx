"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { useLightbox } from "@/components/gallery/Lightbox";
import { Botanical } from "@/components/illustration/Botanical";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Media, MaterialSample } from "@/content/types";

const ease = [0.22, 1, 0.36, 1] as const;

/** How each kind of sample is cut: proportions, outline and surface shading. */
const cuts: Record<MaterialSample["shape"], { aspect: string; style: CSSProperties; shade?: string }> = {
  chip: {
    aspect: "aspect-[4/5]",
    style: { clipPath: "polygon(0 1%, 97% 0, 100% 3%, 99% 98%, 2% 100%, 0 96%)" },
  },
  slab: { aspect: "aspect-[5/4]", style: { borderRadius: 3 } },
  tile: { aspect: "aspect-square", style: { borderRadius: 2 } },
  plank: { aspect: "aspect-[5/1]", style: { borderRadius: 2 } },
  brick: { aspect: "aspect-[2.15/1]", style: { borderRadius: 4 } },
  disc: { aspect: "aspect-square", style: { borderRadius: "9999px" } },
  rooftile: {
    aspect: "aspect-[3/4]",
    style: { clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0 100%)", borderRadius: "40% 40% 8% 8% / 12% 12% 4% 4%" },
    shade: "linear-gradient(90deg, rgba(43,27,24,0.35), rgba(255,240,220,0.18) 45%, rgba(255,240,220,0.18) 55%, rgba(43,27,24,0.35))",
  },
  fabric: {
    aspect: "aspect-square",
    // pinked (zig-zag) lower edge, like a cut fabric sample
    style: {
      clipPath: `polygon(0 0, 100% 0, 100% 94%, ${Array.from({ length: 12 })
        .map((_, i) => `${100 - (i + 0.5) * (100 / 12)}% ${i % 2 ? 94 : 100}%`)
        .join(", ")}, 0 94%)`,
    },
  },
};

/** Where each sample sits on the board (desktop): x / y / width in %, rotation in degrees. */
const layout: Record<string, { x: number; y: number; w: number; r: number }> = {
  "01A": { x: 4, y: 5, w: 15, r: -4 },
  "01B": { x: 15, y: 9, w: 15, r: 3 },
  "01C": { x: 25.5, y: 4, w: 15, r: -2 },
  "03A": { x: 43, y: 6, w: 35, r: -3 },
  "03B": { x: 45, y: 17, w: 35, r: 2 },
  "07A": { x: 84, y: 3, w: 10, r: 8 },
  "07B": { x: 80, y: 25, w: 17, r: -3 },
  "02A": { x: 3, y: 38, w: 17, r: 2 },
  "04B": { x: 6, y: 58, w: 17, r: -3 },
  "04A": { x: 23, y: 40, w: 17, r: -6 },
  "02B": { x: 25, y: 56, w: 10, r: 4 },
  "02C": { x: 34.5, y: 54, w: 10, r: -5 },
  "05A": { x: 45, y: 35, w: 10, r: -3 },
  "05B": { x: 55.5, y: 34, w: 10, r: 4 },
  "05C": { x: 46, y: 49.5, w: 10, r: 2 },
  "05D": { x: 56.5, y: 48.5, w: 10, r: -4 },
  "06A": { x: 68.5, y: 44, w: 13, r: 0 },
  "06B": { x: 80, y: 51, w: 13, r: 0 },
  "06C": { x: 70, y: 62, w: 13, r: 0 },
  "08C": { x: 56, y: 72, w: 15, r: -2 },
  "08A": { x: 71, y: 74, w: 15, r: -4 },
  "08B": { x: 84, y: 71, w: 15, r: 5 },
};

/** One cut sample: texture, optional tint wash, surface shading, shadow. */
function Sample({ m, sizes }: { m: MaterialSample; sizes: string }) {
  const cut = cuts[m.shape];
  return (
    <span
      className={`relative block ${cut.aspect} overflow-hidden`}
      style={{ ...cut.style, backgroundColor: m.color }}
    >
      <SmartImage media={m.texture} sizes={sizes} className="absolute inset-0" />
      {m.tint && <span aria-hidden className="absolute inset-0 mix-blend-multiply" style={{ backgroundColor: m.tint, opacity: 0.6 }} />}
      {/* a little surface light, so the sample reads as an object */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{ background: cut.shade ?? "linear-gradient(140deg, rgba(255,248,236,0.22), transparent 40%, rgba(43,27,24,0.16))" }}
      />
    </span>
  );
}

const toMedia = (m: MaterialSample): Media => ({ ...m.texture, alt: `${m.name} — material sample`, caption: `${m.code} · ${m.name} — ${m.application}` });

/**
 * Material board laid out like a physical sample board: real material
 * samples (plaster chips, stone, brick, planks, tiles, woven discs, a roof
 * tile and fabric cuts) arranged and overlapping on a board, with the
 * selected sample enlarged beside it. Hover a sample to lift it and read
 * its label; click to open it large.
 */
export function MaterialBoard({ materials, groups }: { materials: MaterialSample[]; groups: string[] }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const { open } = useLightbox();
  const m = materials[active];
  const items = materials.map(toMedia);
  const groupNo = (cat: string) => String(groups.indexOf(cat) + 1).padStart(2, "0");

  const select = (i: number) => {
    setActive(i);
    open(items, i);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-8">
        {/* ── desktop: the composed board ── */}
        <div className="paper-plain relative hidden aspect-[1000/760] rounded-sm shadow-[0_40px_70px_-50px_rgba(43,27,24,0.6)] lg:block">
          <span aria-hidden className="tape -top-3 left-10 -rotate-3" />
          <span aria-hidden className="tape -top-3 right-16 rotate-2" />
          <div className="absolute bottom-[6%] left-[4%] max-w-[38%]">
            <p className="eyebrow text-burgundy">Casita · material board</p>
            <p className="hand mt-2 text-[1.35rem] leading-snug text-earth/70">clay, stone, timber, cane and cloth — the materials of a family home</p>
          </div>
          <Botanical kind="sprig" seed={6} className="absolute bottom-[5%] left-[45%] w-14 opacity-80" />

          <ul role="list" aria-label="Material samples">
            {materials.map((mat, i) => {
              const p = layout[mat.code];
              if (!p) return null;
              const on = hovered === i || (hovered === null && active === i);
              return (
                <li
                  key={mat.code}
                  className="absolute"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, zIndex: hovered === i ? 40 : i + 1 }}
                >
                  <button
                    type="button"
                    onClick={() => select(i)}
                    onMouseEnter={() => {
                      setHovered(i);
                      setActive(i);
                    }}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setActive(i)}
                    aria-label={`${mat.code} ${mat.name}: ${mat.application}. Open larger view`}
                    className="group block w-full cursor-zoom-in outline-none"
                  >
                    <span
                      className="block transition-[transform,filter] duration-500 ease-[var(--ease-casita)] group-hover:-translate-y-1.5 group-hover:scale-[1.07] group-focus-visible:scale-[1.07]"
                      style={{
                        rotate: `${p.r}deg`,
                        filter: on
                          ? "drop-shadow(0 18px 18px rgba(43,27,24,0.38))"
                          : "drop-shadow(0 6px 6px rgba(43,27,24,0.28))",
                      }}
                    >
                      <Sample m={mat} sizes="(min-width:1024px) 22vw, 40vw" />
                    </span>
                    {/* the identification label */}
                    <span
                      className={`pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-max max-w-[220px] -translate-x-1/2 rounded-sm bg-paper px-3 py-2 text-left shadow-[0_10px_24px_-12px_rgba(43,27,24,0.55)] transition-all duration-300 ${
                        hovered === i ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                      }`}
                    >
                      <span className="eyebrow block text-burgundy">{mat.code}</span>
                      <span className="mt-0.5 block font-serif text-base leading-tight text-ink">{mat.name}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-earth/70">{mat.application}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ── phones & tablets: the same samples, grouped ── */}
        <div className="space-y-10 lg:hidden">
          {groups.map((g) => (
            <div key={g}>
              <p className="eyebrow mb-4 flex items-baseline gap-3 text-earth/60">
                <span className="font-serif text-sm normal-case italic tracking-normal text-burgundy">{groupNo(g)}</span>
                {g}
              </p>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3">
                {materials.map((mat, i) =>
                  mat.category !== g ? null : (
                    <li key={mat.code}>
                      <button type="button" onClick={() => select(i)} className="group block w-full text-left" aria-label={`${mat.code} ${mat.name}: ${mat.application}. Open larger view`}>
                        <span className={`mx-auto block drop-shadow-[0_8px_8px_rgba(43,27,24,0.28)] transition-transform duration-500 group-active:scale-[1.04] ${mat.shape === "plank" ? "w-full" : mat.shape === "tile" || mat.shape === "rooftile" ? "w-[70%]" : "w-[86%]"}`}>
                          <Sample m={mat} sizes="45vw" />
                        </span>
                        <span className="mt-3 block">
                          <span className="eyebrow text-burgundy">{mat.code}</span>
                          <span className="mt-0.5 block font-serif text-lg leading-tight">{mat.name}</span>
                          <span className="mt-0.5 block text-[12px] text-earth/65">{mat.application}</span>
                        </span>
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── the selected sample, enlarged (desktop) ── */}
      <div className="hidden lg:col-span-4 lg:block" aria-live="polite">
        <div className="sticky top-28">
          <AnimatePresence mode="wait">
            <motion.div key={m.code} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}>
              <button type="button" onClick={() => open(items, active)} className="group relative block w-full cursor-zoom-in" aria-label={`Open ${m.name} larger`}>
                <span className="relative block aspect-[5/4] overflow-hidden rounded-sm shadow-[0_24px_40px_-30px_rgba(43,27,24,0.6)]" style={{ backgroundColor: m.color }}>
                  <SmartImage media={m.texture} sizes="30vw" className="absolute inset-0" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  {m.tint && <span aria-hidden className="absolute inset-0 mix-blend-multiply" style={{ backgroundColor: m.tint, opacity: 0.6 }} />}
                </span>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-paper/85 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 size={14} />
                </span>
              </button>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
                <h3 className="text-3xl leading-tight">{m.name}</h3>
                <span className="shrink-0 font-serif italic text-burgundy">{m.code}</span>
              </div>
              <dl className="divide-y divide-ink/10 text-sm">
                {[
                  ["Group", `${groupNo(m.category)} · ${m.category}`],
                  ["Intended use", m.application],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] py-3">
                    <dt className="eyebrow text-earth/45">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 leading-relaxed text-earth/80">{m.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
