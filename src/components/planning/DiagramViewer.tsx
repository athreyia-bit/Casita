"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { DiagramGroup } from "@/content/types";
import { useLightbox } from "@/components/gallery/Lightbox";
import { Rich } from "@/components/ui/Rich";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Large, readable drawing viewer. Tabs switch between diagram types;
 * thumbnails switch sheets within a type; clicking the sheet opens it in
 * the lightbox with zoom (+/−, double-click, drag to pan). Groups with
 * layout "compare" show all their drawings together, stacked and labelled.
 * Groups with layout "floors" switch drawings with a labelled floor
 * selector instead of thumbnails.
 * Each frame takes the drawing's own proportions when its size is known.
 * A group with an entry in `panels` shows that content full width instead
 * (e.g. the interactive adjacency matrix); its drawings stay one click away
 * through "View original sheet".
 */
export function DiagramViewer({
  groups,
  idPrefix,
  panels = {},
}: {
  groups: DiagramGroup[];
  idPrefix: string;
  panels?: Partial<Record<string, ReactNode>>;
}) {
  const [g, setG] = useState(0);
  const [sheet, setSheet] = useState(0);
  const { open } = useLightbox();
  const group = groups[g];
  const item = group.items[sheet] ?? group.items[0];
  const compare = group.layout === "compare";
  const floors = group.layout === "floors";
  const custom = panels[group.id];
  const ratio = (m: { width?: number; height?: number }) => `${m.width ?? 16} / ${m.height ?? 11}`;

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

      <div id={`${idPrefix}-panel`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${group.id}`} className="mt-8">
        {custom ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow text-burgundy">Drawing {String(g + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-3xl md:text-4xl">{group.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-earth/80">
                    <Rich text={group.description} />
                  </p>
                </div>
                {group.items.length > 0 && (
                  <button
                    onClick={() => open(group.items, 0)}
                    className="flex shrink-0 items-center gap-2 self-start rounded-full bg-ink px-4 py-2 text-xs text-paper transition hover:bg-burgundy md:self-auto"
                  >
                    <Expand size={13} /> View original sheet
                  </button>
                )}
              </div>
              <div className="mt-8">{custom}</div>
            </motion.div>
          </AnimatePresence>
        ) : (
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9">
          {compare ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={group.id}
                className="space-y-6 md:space-y-8"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease }}
              >
                {group.items.map((it, i) => (
                  <figure key={it.src}>
                    <button
                      onClick={() => open(group.items, i)}
                      style={{ aspectRatio: ratio(it) }}
                      className="group relative block w-full cursor-zoom-in overflow-hidden border border-ink/10 bg-paper"
                      aria-label={`Enlarge drawing: ${it.alt}`}
                    >
                      <Image src={it.src} alt={it.alt} fill sizes="(min-width:1024px) 70vw, 100vw" unoptimized={it.src.endsWith(".svg")} className="object-contain" />
                      <span className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[11px] text-paper opacity-90 transition group-hover:bg-burgundy md:right-4 md:top-4 md:px-4 md:py-2 md:text-xs">
                        <Expand size={13} /> Enlarge
                      </span>
                    </button>
                    <figcaption className="mt-3 flex items-baseline gap-3">
                      <span className="font-serif text-sm italic text-burgundy/80">{String(i + 1).padStart(2, "0")}</span>
                      <span className="eyebrow text-ink">{it.caption ?? it.alt}</span>
                    </figcaption>
                  </figure>
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
          <>
          {floors && (
            <div role="group" aria-label="Choose a floor" className="mb-4 inline-flex rounded-full border border-ink/15 bg-paper p-1">
              {group.items.map((it, i) => (
                <button
                  key={it.src}
                  onClick={() => setSheet(i)}
                  aria-pressed={i === sheet}
                  className={`relative rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors md:px-5 md:text-[13px] ${i === sheet ? "text-paper" : "text-earth/60 hover:text-ink"}`}
                >
                  {i === sheet && <motion.span layoutId={`${idPrefix}-floor-pill`} className="absolute inset-0 rounded-full bg-burgundy" transition={{ duration: 0.35, ease }} />}
                  <span className="relative">{it.caption ?? it.alt}</span>
                </button>
              ))}
            </div>
          )}
          <button
            onClick={() => open(group.items, sheet)}
            style={{ aspectRatio: ratio(item) }}
            className="group relative block w-full cursor-zoom-in overflow-hidden border border-ink/10 bg-paper"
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
                <Image src={item.src} alt={item.alt} fill sizes="(min-width:1024px) 70vw, 100vw" unoptimized={item.src.endsWith(".svg") || floors} className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs text-paper opacity-90 transition group-hover:bg-burgundy">
              <Expand size={13} /> Enlarge
            </span>
          </button>
          {floors && (
            <p className="mt-3 flex items-baseline gap-3">
              <span className="font-serif text-sm italic text-burgundy/80">{String(sheet + 1).padStart(2, "0")}</span>
              <span className="eyebrow text-ink">{item.caption ?? item.alt}</span>
            </p>
          )}
          </>
          )}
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
          {!compare && !floors && group.items.length > 1 && (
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
          {!compare && !floors && (
            <p className="mt-auto pt-8 font-serif text-sm italic text-earth/60">
              <Rich text={item.caption ?? item.alt} />
            </p>
          )}
        </div>
      </div>
        )}
      </div>
    </div>
  );
}
