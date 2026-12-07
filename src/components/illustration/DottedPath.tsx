"use client";

import { motion } from "framer-motion";
import { useId } from "react";

type Props = {
  /** SVG path data in the viewBox below */
  d: string;
  viewBox?: string;
  className?: string;
  delay?: number;
  duration?: number;
  preserveAspectRatio?: string;
};

/**
 * A hand-drawn dotted route (like a path on an old site map) that draws
 * itself in when it scrolls into view. A mask is animated rather than the
 * dots themselves, so the dots keep their spacing while being revealed.
 */
export function DottedPath({ d, viewBox = "0 0 400 200", className = "", delay = 0, duration = 2.2, preserveAspectRatio = "none" }: Props) {
  const mask = `dp-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <motion.svg
      viewBox={viewBox}
      className={`pointer-events-none overflow-visible ${className}`}
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      <mask id={mask} maskUnits="userSpaceOnUse">
        <motion.path
          d={d}
          stroke="#fff"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1, transition: { duration, delay, ease: "easeInOut" } } }}
        />
      </mask>
      <path
        d={d}
        mask={`url(#${mask})`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeDasharray="0.1 9"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </motion.svg>
  );
}
