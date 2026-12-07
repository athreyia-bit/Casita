"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Media } from "@/content/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

const ease = [0.22, 1, 0.36, 1] as const;

/** The image opens from an arch into a full-bleed frame as you scroll. */
export function RenderHero({ image, intro }: { image: Media; intro: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.6], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.6], [480, 0]);
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% 0% ${i}% round ${r}px ${r}px 0px 0px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-60%"]);
  const titleOp = useTransform(scrollYProgress, [0.3, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-[200vh] bg-paper">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 top-[22vh] md:top-[26vh]">
          <motion.div style={{ scale }} className="absolute inset-0">
            <SmartImage media={image} preload sizes="100vw" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        </motion.div>

        <motion.div style={{ y: titleY, opacity: titleOp }} className="container-x relative pt-24 md:pt-28">
          <motion.p className="eyebrow flex items-center gap-3 text-burgundy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <span className="font-serif text-sm normal-case italic tracking-normal">Chapter V</span>
            <span className="h-px w-10 bg-terracotta/60" />
            Step Inside
          </motion.p>
          <motion.p className="hand mt-2 text-xl text-earth/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            3D model & renderings
          </motion.p>
          <h1 className="mt-4 flex flex-wrap items-baseline gap-x-6 text-[clamp(3.2rem,10vw,9.5rem)] leading-[0.9]">
            {["Stepping", "inside."].map((w, i) => (
              <span key={w} className="overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "serif-italic text-burgundy" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.1 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        <div className="container-x absolute inset-x-0 bottom-8 flex items-end justify-between gap-6 text-paper">
          <p className="max-w-md text-sm leading-relaxed text-paper/85 [&_.tbc]:text-paper">
            <Rich text={intro} />
          </p>
          <span className="eyebrow hidden text-paper/70 md:block">Scroll to enter</span>
        </div>
      </div>
    </section>
  );
}
