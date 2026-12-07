"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Render } from "@/content/types";
import { useLightbox } from "@/components/gallery/Lightbox";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

/** Rhythm of spans so the grid reads as an art-directed spread, not a tile wall. */
const rhythm = [
  "md:col-span-12 aspect-[16/9]",
  "md:col-span-7 aspect-[4/3]",
  "md:col-span-5 aspect-[4/5] md:mt-24",
  "md:col-span-5 aspect-[4/5]",
  "md:col-span-7 aspect-[4/3] md:mt-24",
  "md:col-span-4 aspect-[3/4]",
  "md:col-span-4 aspect-[3/4] md:mt-16",
  "md:col-span-4 aspect-[3/4]",
];

export function RenderGallery({ items }: { items: Render[] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(items.map((r) => r.category)))], [items]);
  const [cat, setCat] = useState("All");
  const { open } = useLightbox();
  const shown = items.filter((r) => cat === "All" || r.category === cat);

  return (
    <div>
      <div className="no-scrollbar -mx-4 mb-10 flex gap-6 overflow-x-auto px-4 md:mx-0 md:px-0" role="group" aria-label="Filter renders">
        {cats.map((c) => {
          const count = c === "All" ? items.length : items.filter((r) => r.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`group relative shrink-0 pb-2 font-serif text-2xl transition-colors md:text-3xl ${cat === c ? "text-ink" : "text-ink/30 hover:text-ink/70"}`}
            >
              {c}
              <sup className="ml-1 font-sans text-[10px] text-burgundy">{count}</sup>
              {cat === c && <motion.span layoutId="render-cat" className="absolute inset-x-0 bottom-0 h-px bg-terracotta" />}
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-y-16">
        <AnimatePresence mode="popLayout">
          {shown.map((r, k) => (
            <motion.li
              layout
              key={r.src + r.title}
              className={rhythm[k % rhythm.length].replace(/aspect-\S+/, "")}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <button onClick={() => open(shown, k)} className="group block w-full text-left" aria-label={`Enlarge: ${r.title.replace(/[[\]]/g, "")}`}>
                <div className={`relative overflow-hidden ${rhythm[k % rhythm.length].match(/aspect-\S+/)?.[0]}`}>
                  <SmartImage media={r} sizes={k % rhythm.length === 0 ? "100vw" : "(min-width:768px) 50vw, 100vw"} imgClassName="group-hover:scale-[1.03]" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                  <span className="font-serif text-xl">
                    <Rich text={r.title} />
                  </span>
                  <span className="eyebrow shrink-0 text-earth/50">{r.category}</span>
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
