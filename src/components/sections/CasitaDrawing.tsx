"use client";

import { motion } from "framer-motion";

/**
 * Line-drawn elevation of a two-storey house with a tiled roof, arched
 * openings and a balcony — the abstract "Casita". Strokes draw on.
 */
export function CasitaDrawing({ className = "" }: { className?: string }) {
  // Each stroke draws on when the drawing scrolls into view
  const stroke = {
    variants: { hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } },
  };
  const t = (d: number, dur = 2.2) => ({ duration: dur, delay: d, ease: [0.65, 0, 0.35, 1] as const });

  return (
    <motion.svg
      viewBox="0 0 600 420"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {/* ground */}
      <motion.path d="M10 400 H590" {...stroke} transition={t(0.2, 1.6)} />
      {/* main body */}
      <motion.path d="M110 400 V170 H490 V400" {...stroke} transition={t(0.4)} />
      {/* roof */}
      <motion.path d="M90 172 L300 70 L510 172" {...stroke} transition={t(0.6)} />
      <motion.path d="M80 176 H520" {...stroke} transition={t(0.8)} />
      {/* roof tiles */}
      {Array.from({ length: 9 }).map((_, i) => (
        <motion.path key={i} d={`M${130 + i * 42} ${162 - (i < 5 ? i : 8 - i) * 18} q 6 6 12 0`} {...stroke} transition={t(1 + i * 0.05, 1)} />
      ))}
      {/* tower */}
      <motion.path d="M380 170 V40 H450 V170 M372 44 L415 14 L458 44" {...stroke} transition={t(0.9)} />
      <motion.path d="M400 110 V80 a15 15 0 0 1 30 0 V110 Z" {...stroke} transition={t(1.3, 1.4)} />
      {/* upper floor line + balcony */}
      <motion.path d="M110 280 H490" {...stroke} transition={t(1.1)} />
      <motion.path d="M200 280 V300 H400 V280 M215 280 V300 M230 280 V300 M245 280 V300 M260 280 V300 M275 280 V300 M290 280 V300 M305 280 V300 M320 280 V300 M335 280 V300 M350 280 V300 M365 280 V300 M380 280 V300" {...stroke} transition={t(1.4, 1.6)} />
      {/* upper arched windows */}
      {[150, 240, 330, 420].map((x, i) => (
        <motion.path key={x} d={`M${x} 262 V222 a15 15 0 0 1 30 0 V262 Z M${x + 15} 207 V262`} {...stroke} transition={t(1.3 + i * 0.12, 1.6)} />
      ))}
      {/* front door — the heart */}
      <motion.path d="M270 400 V340 a30 30 0 0 1 60 0 V400" {...stroke} transition={t(1.6)} />
      <motion.path d="M300 310 V400" {...stroke} transition={t(1.8, 1.4)} />
      {/* lower windows */}
      {[150, 390].map((x, i) => (
        <motion.path key={x} d={`M${x} 380 V335 a20 20 0 0 1 40 0 V380 Z`} {...stroke} transition={t(1.7 + i * 0.1, 1.6)} />
      ))}
      {/* planters + plants */}
      <motion.path d="M60 400 c-6 -30 10 -60 0 -90 M60 330 c-14 -10 -22 -6 -30 -16 M60 350 c14 -10 24 -6 30 -18 M540 400 c4 -24 -10 -48 2 -74 M542 340 c12 -8 20 -4 26 -14" {...stroke} transition={t(2, 1.8)} />
      {/* candle glow in the doorway */}
      <motion.circle
        cx="300"
        cy="360"
        r="5"
        fill="var(--color-candle)"
        stroke="none"
        variants={{ hidden: { opacity: 0, scale: 0 }, shown: { opacity: [0, 1, 0.75, 1], scale: 1 } }}
        transition={{ delay: 2.8, duration: 1.6 }}
      />
    </motion.svg>
  );
}
