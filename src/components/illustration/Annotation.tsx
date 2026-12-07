"use client";

import { motion } from "framer-motion";

/** Hand-drawn arrow shapes, drawn in a 120 × 80 box, pointing from the text outwards */
const arrows = {
  "down-left": { d: "M104 6 C 96 40 70 62 22 68", head: "M34 58 L 20 68 L 36 76" },
  "down-right": { d: "M16 6 C 24 40 50 62 98 68", head: "M86 58 L 100 68 L 84 76" },
  "up-left": { d: "M104 74 C 96 40 70 18 22 12", head: "M36 4 L 20 12 L 34 22" },
  "up-right": { d: "M16 74 C 24 40 50 18 98 12", head: "M84 4 L 100 12 L 86 22" },
  left: { d: "M114 36 C 86 22 52 52 10 38", head: "M22 28 L 8 38 L 24 48" },
  right: { d: "M6 36 C 34 22 68 52 110 38", head: "M98 28 L 112 38 L 96 48" },
  down: { d: "M60 4 C 40 26 78 48 58 74", head: "M48 64 L 58 76 L 68 64" },
};

export type ArrowDir = keyof typeof arrows;

type Props = {
  children: React.ReactNode;
  arrow?: ArrowDir;
  /** Where the arrow sits relative to the note */
  arrowPosition?: "before" | "after";
  className?: string;
  /** Colour class for text and arrow */
  tone?: string;
  delay?: number;
  rotate?: number;
};

/**
 * A handwritten margin note with an arrow that draws itself in when it
 * scrolls into view — the voice of the designer annotating the journal.
 */
export function Annotation({ children, arrow, arrowPosition = "after", className = "", tone = "text-burgundy", delay = 0, rotate = -3 }: Props) {
  const a = arrow ? arrows[arrow] : null;
  const vertical = arrow === "down" || arrow?.startsWith("up") || arrow?.startsWith("down");
  const svg = a && (
    <svg viewBox="0 0 120 80" className={`shrink-0 overflow-visible ${vertical ? "h-14 w-20" : "h-10 w-20"}`} aria-hidden>
      <motion.path
        d={a.d}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1, transition: { duration: 0.9, delay: delay + 0.5, ease: "easeInOut" } } }}
      />
      <motion.path
        d={a.head}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1, transition: { duration: 0.35, delay: delay + 1.35 } } }}
      />
    </svg>
  );
  return (
    <motion.div
      className={`hand pointer-events-none flex items-end gap-1 text-xl md:text-2xl ${tone} ${className}`}
      style={{ rotate }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {arrowPosition === "before" && svg}
      <motion.span
        className="block"
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] } },
        }}
      >
        {children}
      </motion.span>
      {arrowPosition === "after" && svg}
    </motion.div>
  );
}
