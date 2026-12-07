"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { Media } from "@/content/types";
import { Figure } from "./Figure";

/** Horizontally scrolling, snap-aligned strip of figures with arrow controls. */
export function Filmstrip({ items, aspect = "aspect-[3/4]", itemClass = "w-[72vw] sm:w-[42vw] lg:w-[24vw]" }: { items: Media[]; aspect?: string; itemClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.6, behavior: "smooth" });

  return (
    <div>
      <div className="container-x mb-6 flex justify-end gap-2">
        {[-1, 1].map((d) => (
          <button
            key={d}
            onClick={() => scroll(d)}
            aria-label={d < 0 ? "Scroll back" : "Scroll forward"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition hover:border-ink hover:bg-ink hover:text-paper"
          >
            {d < 0 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
          </button>
        ))}
      </div>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(1rem,4vw,3.5rem)] px-[clamp(1rem,4vw,3.5rem)] md:gap-6">
        {items.map((m, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClass}`}>
            <Figure media={m} group={items} index={i} aspect={aspect} sizes="30vw" label={`${String(i + 1).padStart(2, "0")}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
