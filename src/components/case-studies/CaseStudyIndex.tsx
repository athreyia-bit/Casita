"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/content/types";
import { Figure } from "@/components/gallery/Figure";
import { Rich } from "@/components/ui/Rich";
import { SmartImage } from "@/components/ui/SmartImage";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Index of case studies as an editorial list. Hovering a row floats its
 * cover beside the cursor; clicking expands a summary in place.
 */
export function CaseStudyIndex({ studies }: { studies: CaseStudy[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHover(null)}
    >
      {/* Floating preview */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden w-56 -translate-x-1/2 -translate-y-1/2 lg:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {hover !== null && open !== hover && (
            <motion.div
              key={hover}
              className="arch relative aspect-[3/4] overflow-hidden"
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, ease }}
            >
              <SmartImage media={studies[hover].cover} sizes="224px" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ul className="border-b border-ink/15">
        {studies.map((s, i) => {
          const isOpen = open === i;
          const panelId = `cs-panel-${s.slug}`;
          return (
            <li key={s.slug} className="border-t border-ink/15" onMouseEnter={() => setHover(i)}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[7rem_1fr_14rem_10rem_3rem] md:gap-8 md:py-9"
              >
                <span className="font-serif text-4xl italic leading-none text-burgundy md:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                <span className="transition-transform duration-500 group-hover:translate-x-2">
                  {(s.label || s.kind) && <span className="hand mb-1 block text-lg text-olive">{s.label ?? (s.kind === "Live" ? "live case study" : "literature case study")}</span>}
                  <span className="block font-serif text-[clamp(1.6rem,4vw,3.6rem)] leading-none">
                    <Rich text={s.title} />
                  </span>
                </span>
                <span className="hidden text-sm text-earth/70 md:block">
                  <Rich text={s.location} />
                </span>
                <span className="hidden text-sm text-earth/70 md:block">
                  <Rich text={s.typology} />
                </span>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 md:h-12 md:w-12 ${
                    isOpen ? "rotate-45 border-burgundy bg-burgundy text-paper" : "group-hover:border-ink"
                  }`}
                >
                  <Plus size={18} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    className="overflow-hidden"
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.8, ease }}
                  >
                    <div className="grid gap-8 pb-12 pt-2 md:grid-cols-12 md:gap-10 md:pb-16">
                      <div className="md:col-span-4">
                        <p className="serif-italic text-xl text-earth/80">
                          <Rich text={s.subtitle} />
                        </p>
                        <p className="mt-5 leading-relaxed text-earth/80">
                          <Rich text={s.intro} />
                        </p>
                        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/15 pt-5 text-sm">
                          {[
                            ["Location", s.location],
                            ["Year", s.year],
                            ["Area", s.area ?? "—"],
                            ["Design", s.architect ?? "—"],
                          ].map(([k, v]) => (
                            <div key={k}>
                              <dt className="eyebrow mb-1 text-earth/45">{k}</dt>
                              <dd>
                                <Rich text={v} />
                              </dd>
                            </div>
                          ))}
                        </dl>
                        <Link
                          href={`/case-studies/${s.slug}`}
                          className="group/link mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-sm text-paper transition hover:bg-burgundy"
                        >
                          Open full case study
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper/15 transition-transform group-hover/link:rotate-45">
                            <ArrowUpRight size={16} />
                          </span>
                        </Link>
                      </div>
                      <div className="grid grid-cols-6 gap-3 md:col-span-8 md:gap-4">
                        <Figure media={s.cover} group={[s.cover, ...s.gallery]} index={0} aspect="aspect-[4/5]" className="col-span-6 sm:col-span-3" sizes="(min-width:768px) 30vw, 100vw" caption={false} />
                        <div className="col-span-6 grid grid-cols-2 gap-3 sm:col-span-3 md:gap-4">
                          {s.gallery.slice(0, 4).map((g, gi) => (
                            <Figure key={gi} media={g} group={[s.cover, ...s.gallery]} index={gi + 1} aspect="aspect-square" sizes="15vw" caption={false} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
