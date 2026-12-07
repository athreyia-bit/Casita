"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Grid2x2, LayoutDashboard, Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import type { MoodItem } from "@/content/types";
import { useLightbox } from "@/components/gallery/Lightbox";
import { SmartImage } from "@/components/ui/SmartImage";

const span: Record<MoodItem["size"], string> = {
  sm: "col-span-1 row-span-2",
  md: "col-span-1 row-span-3",
  tall: "col-span-1 row-span-4",
  wide: "col-span-2 row-span-2",
  lg: "col-span-2 row-span-4",
};

/**
 * Interactive moodboard: filter by theme, shuffle the collage, switch
 * between an editorial collage and an even grid, click to enlarge.
 */
export function Moodboard({ items, tags }: { items: MoodItem[]; tags: string[] }) {
  const [tag, setTag] = useState("All");
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [mode, setMode] = useState<"collage" | "grid">("collage");
  const { open } = useLightbox();

  const visible = useMemo(
    () => order.map((i) => items[i]).filter((m) => tag === "All" || m.tags.includes(tag)),
    [order, items, tag],
  );

  const shuffle = () =>
    setOrder((o) => {
      const a = [...o];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter moodboard">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`shrink-0 rounded-full border px-4 py-2 text-[13px] transition-colors ${
                tag === t ? "border-ink bg-ink text-paper" : "border-ink/20 text-earth hover:border-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={shuffle} className="flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-[13px] transition hover:border-ink">
            <Shuffle size={14} /> Shuffle
          </button>
          <div className="flex rounded-full border border-ink/20 p-1" role="group" aria-label="Layout">
            {(["collage", "grid"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                aria-label={`${m} layout`}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition ${mode === m ? "bg-burgundy text-paper" : "text-earth"}`}
              >
                {m === "collage" ? <LayoutDashboard size={15} /> : <Grid2x2 size={15} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <LayoutGroup>
        <motion.ul
          layout
          className={`grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 ${
            mode === "collage" ? "auto-rows-[70px] md:auto-rows-[90px] lg:auto-rows-[110px]" : "auto-rows-auto"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((m) => (
              <motion.li
                layout
                key={m.src}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={mode === "collage" ? span[m.size] : "col-span-1 aspect-square"}
              >
                <button
                  onClick={() => open(visible, visible.indexOf(m))}
                  className="group relative block h-full w-full overflow-hidden"
                  aria-label={`Enlarge: ${m.caption ?? m.alt}`}
                >
                  <SmartImage media={m} sizes="(min-width:768px) 25vw, 50vw" imgClassName="group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-3 bottom-3 translate-y-2 text-left opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="eyebrow block text-paper/70">{m.tags.join(" · ")}</span>
                    <span className="font-serif text-lg italic text-paper">{m.caption}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
      <p className="mt-4 text-right text-xs text-earth/50">
        {visible.length} of {items.length} references
      </p>
    </div>
  );
}
