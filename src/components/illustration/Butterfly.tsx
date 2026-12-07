"use client";

import { motion } from "framer-motion";

/** Lazy figure-of-eight flight paths, in px */
const drifts = {
  a: { x: [0, 40, 70, 30, -20, 0], y: [0, -30, 0, 26, 10, 0], rotate: [-8, 10, 4, -12, -4, -8] },
  b: { x: [0, -36, -60, -20, 24, 0], y: [0, 20, -14, -36, -10, 0], rotate: [6, -10, -4, 12, 2, 6] },
  c: { x: [0, 28, 10, -30, -14, 0], y: [0, -18, -40, -22, 8, 0], rotate: [0, 12, -6, -14, 6, 0] },
};

type Props = {
  className?: string;
  color?: string;
  size?: number;
  delay?: number;
  drift?: keyof typeof drifts;
  /** Seconds for one loop of the flight path */
  duration?: number;
};

/**
 * A small butterfly that drifts along a slow loop and flaps its wings.
 * Purely decorative. With reduced motion it simply rests in place.
 */
export function Butterfly({ className = "", color = "#c47750", size = 26, delay = 0, drift = "a", duration = 16 }: Props) {
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, ...drifts[drift] }}
      transition={{
        opacity: { duration: 1.5, delay },
        default: { duration, delay, repeat: Infinity, ease: "easeInOut" },
      }}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 40 40" className="h-full w-full overflow-visible">
        <g className="wing-l" style={{ animationDelay: `${-delay}s` }}>
          <path d="M20 20 C 12 4 2 6 4 14 C 5 19 12 21 20 20 Z" fill={color} />
          <path d="M20 21 C 12 24 6 32 11 34 C 15 35 19 28 20 21 Z" fill={color} opacity="0.85" />
          <circle cx="9" cy="12" r="1.6" fill="#f2e8d9" opacity="0.8" />
        </g>
        <g className="wing-r" style={{ animationDelay: `${-delay}s` }}>
          <path d="M20 20 C 28 4 38 6 36 14 C 35 19 28 21 20 20 Z" fill={color} />
          <path d="M20 21 C 28 24 34 32 29 34 C 25 35 21 28 20 21 Z" fill={color} opacity="0.85" />
          <circle cx="31" cy="12" r="1.6" fill="#f2e8d9" opacity="0.8" />
        </g>
        <path d="M20 13 V29" stroke="#2b1b18" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M20 13 Q 17 8 15 7 M20 13 Q 23 8 25 7" stroke="#2b1b18" strokeWidth="0.8" fill="none" />
      </svg>
    </motion.span>
  );
}
