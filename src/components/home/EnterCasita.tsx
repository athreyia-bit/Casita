"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Box } from "lucide-react";
import { useRef } from "react";
import { CasitaHouse, DOOR_ORIGIN } from "@/components/illustration/CasitaHouse";
import { Rich } from "@/components/ui/Rich";
import { enterCasita } from "@/content/home";

/**
 * "Enter CASITA" — scrolling walks the visitor up the path towards the
 * house; the doors swing open, the doorway fills the screen, and inside
 * waits the place for the 3D model (a placeholder until it is ready).
 */
export function EnterCasita() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(scrollYProgress, [0, 0.62], [0.82, 3.4]);
  const doors = useTransform(scrollYProgress, [0.18, 0.46], [0, 1]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.16], ["0%", "-30%"]);
  const glow = useTransform(scrollYProgress, [0.5, 0.66], [0, 1]);
  const panelOpacity = useTransform(scrollYProgress, [0.64, 0.78], [0, 1]);
  const panelY = useTransform(scrollYProgress, [0.64, 0.8], [40, 0]);
  const panelEvents = useTransform(panelOpacity, (v) => (v > 0.6 ? "auto" : "none"));

  return (
    <section ref={ref} id="enter" className="relative h-[300vh]" aria-label={enterCasita.title}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* the approach */}
        <motion.div style={{ scale, transformOrigin: DOOR_ORIGIN }} className="w-[min(92vw,1100px,calc((100svh-6rem)*1.5))]" data-cursor="flower">
          <CasitaHouse doorProgress={doors} butterflies={false} />
        </motion.div>

        <motion.div style={{ opacity: introOpacity, y: introY }} className="container-x pointer-events-none absolute inset-x-0 top-24 text-center md:top-28">
          <p className="eyebrow text-burgundy">The Foundation · The approach</p>
          <h2 className="mt-3 text-[clamp(2.6rem,6vw,5.6rem)] leading-none">
            Enter <span className="serif-italic text-burgundy">CASITA</span>
          </h2>
          <p className="hand mt-3 text-xl text-earth/65">keep scrolling to walk up the path</p>
        </motion.div>

        {/* warm light inside the doorway */}
        <motion.div
          aria-hidden
          style={{ opacity: glow }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,#fff3da_0%,#f3dfbd_55%,#e8d9c5_100%)]"
        />

        {/* inside: the model, to come */}
        <motion.div style={{ opacity: panelOpacity, y: panelY, pointerEvents: panelEvents }} className="container-x absolute inset-x-0">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow text-burgundy">You are inside</p>
              <h3 className="mt-4 text-[clamp(2.2rem,4.4vw,4rem)] leading-[1]">{enterCasita.title}</h3>
              <p className="mt-5 leading-relaxed text-earth/80">{enterCasita.intro}</p>
              <Link
                href="/renders"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-burgundy py-3 pl-6 pr-3 text-sm text-paper transition-colors hover:bg-ink"
              >
                Step inside — Chapter V
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
            {/* SketchUp model placeholder — replace with the embed later */}
            <div className="md:col-span-7">
              <div className="arch relative flex aspect-[4/3] flex-col items-center justify-center gap-4 border-2 border-dashed border-burgundy/35 bg-paper/70 p-8 text-center">
                <Box size={34} strokeWidth={1.2} className="text-burgundy/70" />
                <p className="eyebrow text-earth/60">{enterCasita.modelTitle}</p>
                <p className="max-w-sm text-sm leading-relaxed text-earth/75">
                  <Rich text={enterCasita.modelNote} />
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
