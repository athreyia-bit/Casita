"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Botanical } from "./Botanical";

type Props = {
  children: ReactNode;
  /** Arched (like the Casita's doorway) or square-headed colonial window */
  shape?: "arch" | "square";
  /** Louvred shutters that swing open as the frame scrolls into view */
  shutters?: boolean;
  /** A tumble of bougainvillea over one corner */
  flowers?: "left" | "right" | false;
  className?: string;
  /** Tailwind aspect class for the opening */
  aspect?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * A timber colonial window that frames a photo (or anything). Reuses the
 * Casita house's language — burgundy frame, olive shutters, a plaster
 * sill — so images across the site read as views through its windows.
 */
export function WindowFrame({ children, shape = "square", shutters = true, flowers = false, className = "", aspect = "aspect-[3/4]" }: Props) {
  const radius = shape === "arch" ? "arch" : "";
  return (
    <motion.div className={`relative ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true, margin: "-12% 0px" }}>
      {/* timber frame */}
      <div className={`relative bg-burgundy p-[3.5%] shadow-[0_30px_50px_-30px_rgba(43,27,24,0.6)] ${radius}`}>
        <div className={`relative overflow-hidden ${aspect} ${radius}`} style={{ perspective: "900px" }}>
          {children}
          {/* glazing bars */}
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-burgundy/80" />
          {shutters && (
            <>
              <motion.span
                aria-hidden
                className="shutter absolute inset-y-0 left-0 w-1/2 origin-left"
                variants={{ hidden: { rotateY: 0 }, shown: { rotateY: -100, transition: { duration: 1.6, ease, delay: 0.15 } } }}
              />
              <motion.span
                aria-hidden
                className="shutter absolute inset-y-0 right-0 w-1/2 origin-right"
                variants={{ hidden: { rotateY: 0 }, shown: { rotateY: 100, transition: { duration: 1.6, ease, delay: 0.25 } } }}
              />
            </>
          )}
        </div>
      </div>
      {/* plaster sill */}
      <div aria-hidden className="relative -mx-[4%] h-3 rounded-[2px] bg-parchment shadow-[0_6px_10px_-6px_rgba(43,27,24,0.5)]" />
      {flowers && (
        <Botanical
          kind="bougainvillea"
          flip={flowers === "right"}
          className={`absolute -top-[10%] w-[46%] ${flowers === "right" ? "-right-[14%]" : "-left-[14%]"}`}
        />
      )}
    </motion.div>
  );
}
