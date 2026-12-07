"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const LETTERS = "CASITA".split("");
export const INTRO_KEY = "casita-intro-seen";
const KEY = INTRO_KEY;

/**
 * Opening sequence, once per browser session: the letters of CASITA
 * rise into place, a candle is lit, and the curtain lifts.
 */
export function Loader() {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(progress, (v) => `scaleX(${v / 100})`);

  useEffect(() => {
    // An inline script in <head> marks returning visitors before paint
    // (html[data-intro-seen]), so CSS hides the loader with no flash.
    const seen = document.documentElement.dataset.introSeen === "1";
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const duration = seen ? 0 : reduce ? 0.6 : 2.1;
    const controls = animate(progress, 100, { duration, ease: [0.65, 0, 0.35, 1] });
    const t = setTimeout(() => setShow(false), seen ? 0 : duration * 1000 + 350);
    return () => {
      controls.stop();
      clearTimeout(t);
    };
  }, [progress, reduce]);

  useEffect(() => {
    document.documentElement.style.overflow = show ? "hidden" : "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="casita-loader fixed inset-0 z-[150] flex flex-col items-center justify-center bg-ivory text-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease }}
          aria-hidden
        >
          <div className="contours absolute inset-0 opacity-70" />
          <div className="relative flex items-end">
            {LETTERS.map((l, i) => (
              <span key={i} className="overflow-hidden">
                <motion.span
                  className="block font-serif text-[clamp(3.5rem,14vw,11rem)] leading-[0.9] tracking-[0.08em]"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.08 }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
            {/* candle flame lights above the I */}
            <motion.svg
              viewBox="0 0 10 16"
              className="absolute -top-6 left-[52.5%] h-6 w-4 md:-top-10 md:h-9 md:w-6"
              initial={{ opacity: 0, scale: 0.3, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 1.1 }}
            >
              <path d="M5 0c3.4 4 4 7.2 2.5 9.6a2.9 2.9 0 0 1-5 0C1 7.2 1.6 4 5 0Z" fill="var(--color-candle)" />
            </motion.svg>
          </div>
          <motion.p
            className="relative mt-6 font-serif text-base italic text-earth/70 md:text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            a home where families heal together
          </motion.p>
          <div className="absolute inset-x-0 bottom-10 mx-auto flex w-[min(80vw,420px)] items-center gap-4">
            <div className="h-px flex-1 bg-ink/15">
              <motion.div className="h-px origin-left bg-terracotta" style={{ transform: bar }} />
            </div>
            <motion.span className="eyebrow tabular-nums text-earth/60">{pct}</motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
