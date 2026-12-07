"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { chapterFor } from "@/content/site";

/** The very first page of a visit gets the intro loader, not a page turn */
let firstLoad = true;

/**
 * Page transition: moving between chapters turns a page of the
 * storybook. A parchment leaf carrying the chapter's name swings away
 * from its spine, and the new page rises in beneath it.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const chapter = chapterFor(pathname);
  const [turn] = useState(() => !firstLoad);

  useEffect(() => {
    firstLoad = false;
  }, []);

  return (
    <>
      {/* Next.js scrolls a new page to its first element when that element
          is off-screen. This zero-height anchor gives it a target at the very
          top, since the animated wrapper below spans the whole page. */}
      <div aria-hidden className="h-0 w-full" />

      {turn && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[95]" style={{ perspective: "2200px" }}>
          <motion.div
            className="paper-plain absolute inset-0 flex origin-left flex-col items-center justify-center bg-cream text-center [backface-visibility:hidden]"
            initial={{ rotateY: 0, opacity: 1 }}
            animate={{ rotateY: -110, opacity: [1, 1, 0] }}
            transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1], delay: 0.35, opacity: { duration: 1.15, delay: 0.35, times: [0, 0.7, 1] } }}
          >
            <span className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink/15 to-transparent" />
            {chapter && (
              <>
                <p className="font-serif text-2xl italic text-burgundy">Chapter {chapter.numeral}</p>
                <p className="mt-2 font-serif text-[clamp(2.4rem,6vw,5rem)] leading-none text-ink">{chapter.label}</p>
                <p className="hand mt-3 text-xl text-earth/60">{chapter.subtitle}</p>
              </>
            )}
          </motion.div>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: turn ? 0.45 : 0 }}
      >
        {children}
      </motion.div>
    </>
  );
}
