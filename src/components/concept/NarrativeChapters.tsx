"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DottedPath } from "@/components/illustration/DottedPath";
import { Reveal } from "@/components/motion/Reveal";
import type { narrative } from "@/content/concept";

type Chapter = (typeof narrative)[number];

/**
 * 3.3 — the design narrative as three staggered chapters, each with a
 * small hand-drawn architectural sketch, joined by a dotted path.
 */
export function NarrativeChapters({ chapters }: { chapters: Chapter[] }) {
  return (
    <div className="relative mt-14 md:mt-20">
      <DottedPath
        d="M40 40 C 200 10 260 160 400 150 S 620 260 760 300"
        viewBox="0 0 800 340"
        className="pointer-events-none absolute inset-x-0 top-6 hidden h-[340px] w-full md:block"
      />
      <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
        {chapters.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 0.1} className={`group border-t border-ink/15 pt-6 ${i === 1 ? "md:mt-16" : i === 2 ? "md:mt-32" : ""}`}>
            <div className="paper-plain relative mb-7 flex h-36 items-center justify-center overflow-hidden rounded-sm shadow-[0_18px_30px_-26px_rgba(43,27,24,0.55)] transition-transform duration-500 group-hover:-translate-y-1">
              <Sketch kind={c.sketch} />
            </div>
            <p className="font-serif text-sm italic text-burgundy">{c.label}</p>
            <h3 className="mt-3 text-3xl">{c.title}</h3>
            <p className="hand mt-2 text-xl leading-snug text-terracotta">{c.subtitle}</p>
            <p className="mt-4 leading-relaxed text-earth/80">{c.body}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

/** Line sketches drawn in, one per chapter: the room · the house · the five spaces */
function Sketch({ kind }: { kind: Chapter["sketch"] }) {
  const still = useReducedMotion();
  const draw = (delay = 0) =>
    still
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: { duration: 1.6, delay, ease: "easeInOut" as const },
        };
  const stroke = { fill: "none", stroke: "#4a2c27", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const accent = { ...stroke, stroke: "#c47750" };

  return (
    <svg viewBox="0 0 240 120" className="h-full w-full max-w-[280px] p-4" aria-hidden>
      {kind === "room" && (
        <g>
          {/* a formal desk and two chairs facing it … */}
          <motion.path {...draw()} {...stroke} strokeOpacity={0.45} d="M20 92 H100 M30 92 V70 H90 V92 M40 70 V60 H80 V70" />
          <motion.path {...draw(0.2)} {...stroke} strokeOpacity={0.45} d="M28 104 V92 M92 104 V92" />
          <motion.path {...draw(0.3)} {...stroke} strokeOpacity={0.45} d="M112 96 l8 -30 l-8 30 M100 96 h22" />
          {/* … becomes a low table with a family around it */}
          <motion.path {...draw(0.6)} {...accent} d="M140 70 q 6 -10 14 0 M134 74 l -10 18" />
          <motion.path {...draw(0.8)} {...stroke} d="M150 92 H222 M158 92 V104 M214 92 V104" />
          <motion.path {...draw(1)} {...stroke} d="M146 86 c 0 -16 26 -16 26 0 M190 86 c 0 -16 26 -16 26 0 M168 80 c 0 -12 20 -12 20 0" />
          <motion.path {...draw(1.2)} {...accent} d="M176 60 c -4 -8 4 -14 0 -22 M186 60 c -4 -8 4 -14 0 -22" />
        </g>
      )}
      {kind === "house" && (
        <g>
          <motion.path {...draw()} {...stroke} d="M40 104 V56 L120 20 L200 56 V104 Z" />
          <motion.path {...draw(0.3)} {...accent} d="M30 60 L120 16 L210 60" />
          <motion.path {...draw(0.5)} {...stroke} d="M106 104 V78 a14 14 0 0 1 28 0 V104" />
          <motion.path {...draw(0.7)} {...stroke} d="M58 80 v-14 a8 8 0 0 1 16 0 v14 z M166 80 v-14 a8 8 0 0 1 16 0 v14 z" />
          <motion.path {...draw(0.9)} {...stroke} d="M48 62 H192 M52 62 v-6 M188 62 v-6" strokeOpacity={0.6} />
          <motion.path {...draw(1.1)} {...accent} d="M18 104 c 6 -20 14 -26 22 -30 M210 104 c -4 -16 -12 -26 -20 -30 M214 82 c 6 -4 12 -2 14 4" />
          <motion.path {...draw(1.2)} {...stroke} d="M10 104 H230" strokeOpacity={0.5} />
        </g>
      )}
      {kind === "spaces" && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 22 + i * 42;
            const color = ["#68734B", "#722F3E", "#B5843C", "#C98A7A", "#C47750"][i];
            return (
              <g key={i}>
                <motion.path {...draw(i * 0.18)} {...stroke} stroke={color} strokeWidth={2} d={`M${x} 98 V58 a16 16 0 0 1 32 0 V98`} />
                <motion.path {...draw(0.4 + i * 0.18)} {...stroke} strokeOpacity={0.35} d={`M${x + 16} 98 V62`} />
              </g>
            );
          })}
          <motion.path {...draw(1.1)} {...stroke} d="M12 98 H228" />
          <motion.path {...draw(1.3)} {...accent} strokeDasharray="2 5" d="M38 30 C 80 10 160 10 202 30" />
        </g>
      )}
    </svg>
  );
}
