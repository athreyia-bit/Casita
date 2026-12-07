"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { DiagramGroup } from "@/content/types";
import { useLightbox } from "@/components/gallery/Lightbox";
import { Rich } from "@/components/ui/Rich";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Large, readable drawing viewer. Tabs switch between diagram types;
 * thumbnails switch sheets within a type; clicking the sheet opens it in
 * the lightbox with zoom (+/−, double-click, drag to pan).
 */
export function DiagramViewer({ groups, idPrefix }: { groups: DiagramGroup[]; idPrefix: string }) {
  const [g, setG] = useState(0);
  const [sheet, setSheet] = useState(0);
  const { open } = useLightbox();
  const group = groups[g];
  const item = group.items[sheet] ?? group.items[0];

  return (
    <div>
      <div className="no-scrollbar -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <div role="tablist" aria-label="Drawing type" className="flex min-w-max gap-1 border-b border-ink/15">
          {groups.map((gr, i) => (
            <button
              key={gr.id}
              role="tab"
              id={`${idPrefix}-tab-${gr.id}`}
              aria-selected={i === g}
              aria-controls={`${idPrefix}-panel`}
              onClick={() => {
                setG(i);
                setSheet(0);
              }}
              className={`relative px-4 py-3 text-[13px] font-medium transition-colors md:px-5 ${i === g ? "text-ink" : "text-earth/50 hover:text-ink"}`}
            >
              <span className="mr-2 font-serif italic text-burgundy/80">{String(i + 1).padStart(2, "0")}</span>
              {gr.label}
              {i === g && <motion.span layoutId={`${idPrefix}-tab-line`} className="absolute inset-x-0 -bottom-px h-0.5 bg-terracotta" />}
            </button>
          ))}
        </div>
      </div>

      <div id={`${idPrefix}-panel`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${group.id}`} className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <button
            onClick={() => open(group.items, sheet)}
            className="group relative block aspect-[16/11] w-full cursor-zoom-in overflow-hidden border border-ink/10 bg-paper"
            aria-label={`Enlarge drawing: ${item.alt}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={item.src + g + sheet}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                <Image src={item.src} alt={item.alt} fill sizes="(min-width:1024px) 70vw, 100vw" unoptimized={item.src.endsWith(".svg")} className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs text-paper opacity-90 transition group-hover:bg-burgundy">
              <Expand size={13} /> Enlarge
            </span>
          </button>
        </div>
        <div className="flex flex-col lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div key={group.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <p className="eyebrow text-burgundy">Drawing {String(g + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-3xl md:text-4xl">{group.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-earth/80">
                <Rich text={group.description} />
              </p>
            </motion.div>
          </AnimatePresence>
          {group.items.length > 1 && (
            <div className="mt-8">
              <p className="eyebrow mb-3 text-earth/45">Sheets</p>
              <div className="grid grid-cols-3 gap-2 lg:grid-cols-2">
                {group.items.map((it, i) => (
                  <button
                    key={i}
                    onClick={() => setSheet(i)}
                    aria-pressed={i === sheet}
                    aria-label={`Show sheet ${i + 1}: ${it.caption ?? it.alt}`}
                    className={`relative aspect-[16/11] overflow-hidden border bg-paper transition ${i === sheet ? "border-terracotta" : "border-ink/10 opacity-60 hover:opacity-100"}`}
                  >
                    <Image src={it.src} alt="" fill sizes="120px" unoptimized={it.src.endsWith(".svg")} className="object-contain" />
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="mt-auto pt-8 font-serif text-sm italic text-earth/60">
            <Rich text={item.caption ?? item.alt} />
          </p>
        </div>
      </div>
    </div>
  );
}
