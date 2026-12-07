"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Material } from "@/content/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

const ease = [0.22, 1, 0.36, 1] as const;

function Swatch({ m, className = "" }: { m: Material; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: m.color }}>
      {m.texture && <SmartImage media={m.texture} sizes="(min-width:768px) 40vw, 50vw" />}
    </div>
  );
}

/**
 * Material board laid out like a physical sample board: chips on the
 * left, the selected sample enlarged with its specification on the right.
 */
export function MaterialBoard({ materials }: { materials: Material[] }) {
  const [active, setActive] = useState(0);
  const m = materials[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-6 lg:gap-4" role="tablist" aria-label="Materials">
        {materials.map((mat, i) => {
          const on = i === active;
          return (
            <button
              key={mat.code}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className="group text-left"
            >
              <Swatch
                m={mat}
                className={`aspect-square transition-all duration-500 ${on ? "ring-2 ring-terracotta ring-offset-4 ring-offset-paper" : "opacity-85 group-hover:opacity-100"} ${
                  i % 3 === 1 ? "rounded-t-full" : i % 3 === 2 ? "rounded-full" : ""
                }`}
              />
              <span className="mt-3 flex items-baseline justify-between gap-2">
                <span className="font-serif text-base leading-tight">
                  <Rich text={mat.name} />
                </span>
                <span className="eyebrow shrink-0 text-earth/45">{mat.code}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5 lg:col-start-8" role="tabpanel" aria-live="polite">
        <div className="sticky top-28">
          <AnimatePresence mode="wait">
            <motion.div key={m.code} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }}>
              <Swatch m={m} className="aspect-[5/4]" />
              <div className="mt-6 flex items-baseline justify-between border-b border-ink/15 pb-4">
                <h3 className="text-3xl md:text-4xl">
                  <Rich text={m.name} />
                </h3>
                <span className="font-serif italic text-burgundy">{m.code}</span>
              </div>
              <dl className="divide-y divide-ink/10 text-sm">
                {[
                  ["Category", m.category],
                  ["Finish", m.finish],
                  ["Application", m.application],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8rem_1fr] py-3">
                    <dt className="eyebrow text-earth/45">{k}</dt>
                    <dd>
                      <Rich text={v} />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 leading-relaxed text-earth/80">
                <Rich text={m.description} />
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
