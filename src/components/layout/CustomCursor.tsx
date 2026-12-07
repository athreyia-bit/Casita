"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * A quiet companion to the normal cursor (desktop mice only, and never
 * with reduced motion): a small ring that trails the pointer and changes
 * with what is underneath it.
 *   links & buttons            → the ring widens
 *   [data-cursor="flower"]     → a bougainvillea bloom (over illustrations)
 *   [data-cursor="open"]       → "OPEN" (over the doors)
 * The system cursor stays visible, so nothing about pointing changes.
 */

type Mode = "default" | "link" | "flower" | "open";

const QUERY = "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const tagged = t?.closest?.("[data-cursor]")?.getAttribute("data-cursor");
      if (tagged === "open" || tagged === "flower") setMode(tagged);
      else if (t?.closest?.("a, button, [role='button'], [role='tab'], label, select")) setMode("link");
      else setMode("default");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = { default: 26, link: 46, flower: 34, open: 74 }[mode];

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[120]" style={{ x: sx, y: sy }}>
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: mode === "open" ? "rgba(114,47,62,0.92)" : mode === "link" ? "rgba(114,47,62,0.08)" : "rgba(114,47,62,0)",
          borderColor: mode === "flower" || mode === "open" ? "rgba(114,47,62,0)" : "rgba(114,47,62,0.45)",
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderWidth: 1, borderStyle: "solid" }}
      >
        <AnimatePresence mode="wait">
          {mode === "open" && (
            <motion.span
              key="open"
              className="eyebrow text-[10px] text-paper"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
            >
              Open
            </motion.span>
          )}
          {mode === "flower" && (
            <motion.svg
              key="flower"
              viewBox="-20 -20 40 40"
              className="h-full w-full"
              initial={{ opacity: 0, rotate: -40, scale: 0.4 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
            >
              {[0, 120, 240].map((r) => (
                <path key={r} d="M0 -2 Q 9 -14 0 -18 Q -9 -14 0 -2 Z" fill="#a8475d" opacity="0.9" transform={`rotate(${r})`} />
              ))}
              <circle r="2.6" fill="#f2e8d9" />
              <circle r="1.2" fill="#d9a441" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
