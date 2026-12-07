"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { encantoParallels } from "@/content/concept";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

/**
 * From film to space. On large screens the section pins and the motifs
 * travel sideways as you scroll; on small screens they simply stack.
 */
export function HorizontalParallels() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = encantoParallels.length;
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((n - 1) / (n + 0.6)) * 100}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const Card = ({ p, i }: { p: (typeof encantoParallels)[number]; i: number }) => (
    <article className="grid w-full shrink-0 gap-6 md:grid-cols-2 md:gap-10 lg:w-[62vw] lg:pr-[6vw]">
      <div className="arch relative aspect-[4/5] overflow-hidden">
        <SmartImage media={p.image} sizes="(min-width:1024px) 30vw, 100vw" />
      </div>
      <div className="flex flex-col justify-end">
        <span className="font-serif text-6xl italic leading-none text-burgundy/80">{String(i + 1).padStart(2, "0")}</span>
        <h3 className="mt-4 text-4xl md:text-5xl">{p.motif}</h3>
        <p className="eyebrow mt-8 text-earth/45">In the film</p>
        <p className="mt-2 font-serif text-xl italic leading-snug text-earth/85">{p.film}</p>
        <p className="eyebrow mt-6 text-earth/45">In CASITA</p>
        <p className="mt-2 leading-relaxed text-earth/85">
          <Rich text={p.translation} />
        </p>
      </div>
    </article>
  );

  return (
    <>
      {/* Desktop: pinned horizontal travel */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${n * 85}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="container-x mb-10 flex items-center justify-between">
            <p className="eyebrow text-burgundy">From film to floor plan</p>
            <div className="h-px w-48 bg-ink/15">
              <motion.div className="h-px bg-terracotta" style={{ width: bar }} />
            </div>
          </div>
          <motion.div style={{ x }} className="flex pl-[max(3.5rem,calc((100vw-1600px)/2+3.5rem))]">
            {encantoParallels.map((p, i) => (
              <Card key={p.motif} p={p} i={i} />
            ))}
          </motion.div>
        </div>
      </div>
      {/* Mobile / tablet: stacked */}
      <div className="container-x space-y-16 lg:hidden">
        <p className="eyebrow text-burgundy">From film to floor plan</p>
        {encantoParallels.map((p, i) => (
          <Card key={p.motif} p={p} i={i} />
        ))}
      </div>
    </>
  );
}
