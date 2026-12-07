"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Render } from "@/content/types";
import { useLightbox } from "@/components/gallery/Lightbox";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

const ease = [0.22, 1, 0.36, 1] as const;

/** Cinematic, one-at-a-time render viewer with keyboard and swipe. */
export function RenderSlideshow({ items }: { items: Render[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const { open } = useLightbox();
  const ref = useRef<HTMLDivElement>(null);
  const r = items[i];

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setI((x) => (x + d + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div ref={ref} tabIndex={0} aria-roledescription="carousel" aria-label="Room-by-room renders" className="outline-none">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink sm:aspect-[16/10] lg:aspect-[21/10]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0%)" }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 1.1, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease }}>
              <SmartImage media={r} sizes="100vw" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-paper md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <p className="eyebrow text-paper/70">
                {String(i + 1).padStart(2, "0")} — {r.category}
              </p>
              <p className="mt-2 font-serif text-3xl md:text-5xl [&_.tbc]:text-paper">
                <Rich text={r.title} />
              </p>
            </motion.div>
          </AnimatePresence>
          <button onClick={() => open(items, i)} className="pointer-events-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-paper/40 backdrop-blur transition hover:bg-paper hover:text-ink" aria-label="View full screen">
            <Expand size={18} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous render" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper">
          <ArrowLeft size={18} />
        </button>
        <button onClick={() => go(1)} aria-label="Next render" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper">
          <ArrowRight size={18} />
        </button>
        <div className="flex flex-1 gap-1.5">
          {items.map((_, k) => (
            <button
              key={k}
              onClick={() => {
                setDir(k > i ? 1 : -1);
                setI(k);
              }}
              aria-label={`Go to render ${k + 1}`}
              aria-current={k === i}
              className="group relative h-8 flex-1"
            >
              <span className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 transition-all ${k === i ? "h-[3px] bg-terracotta" : "bg-ink/20 group-hover:bg-ink/50"}`} />
            </button>
          ))}
        </div>
        <span className="eyebrow shrink-0 tabular-nums text-earth/60">
          {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
