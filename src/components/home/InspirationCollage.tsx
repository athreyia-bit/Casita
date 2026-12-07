"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { RevealText, Reveal } from "@/components/motion/Reveal";
import { Rich } from "@/components/ui/Rich";
import { SmartImage } from "@/components/ui/SmartImage";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { Butterfly } from "@/components/illustration/Butterfly";
import { DottedPath } from "@/components/illustration/DottedPath";
import { CasitaDrawing } from "@/components/sections/CasitaDrawing";
import { useLightbox } from "@/components/gallery/Lightbox";
import { inspiration } from "@/content/home";

/** One item pinned to the scrapbook page; drifts at its own speed */
function Piece({
  progress,
  speed,
  rotate = 0,
  className = "",
  children,
}: {
  progress: MotionValue<number>;
  speed: number;
  rotate?: number;
  className?: string;
  children: ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [speed * 60, speed * -60]);
  return (
    <motion.div style={{ y, rotate }} className={className}>
      {children}
    </motion.div>
  );
}

const brand = ["#722F3E", "#D8C3A5", "#68734B", "#C47750", "#E8D9C5"];

/**
 * "The Inspiration" — a scrapbook spread: a Colombian colonial street,
 * the first sketch of the house, notes on the Encanto idea, material
 * samples, the palette and space for the designer's own references.
 * On large screens the pieces drift at different speeds as you scroll.
 */
export function InspirationCollage() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { open } = useLightbox();

  return (
    <section ref={ref} id="inspiration" className="contours relative overflow-hidden pb-12 pt-24 md:pb-16 md:pt-36">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-burgundy">The Foundation · Scrapbook</p>
            <RevealText text="The inspiration." as="h2" className="mt-5 text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.95]" />
          </div>
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="leading-relaxed text-earth/80">{inspiration.intro}</p>
          </Reveal>
        </div>

        <div data-cursor="flower" className="relative mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-20 lg:block lg:h-[880px]">
          <DottedPath
            d="M120 150 C 300 60 420 260 560 220 S 760 120 860 300 S 700 620 520 600 S 220 760 160 880"
            viewBox="0 0 1000 1000"
            className="absolute inset-0 hidden h-full w-full text-burgundy/60 lg:block"
            duration={3}
          />

          {/* Colombian colonial street */}
          <Piece progress={scrollYProgress} speed={0.6} rotate={-3} className="col-span-2 lg:absolute lg:left-[2%] lg:top-[3%] lg:w-[30%]">
            <button type="button" onClick={() => open([inspiration.street])} className="print relative block w-full cursor-zoom-in text-left" aria-label={`Enlarge: ${inspiration.street.alt}`}>
              <span aria-hidden className="tape -top-3 left-8 -rotate-6" />
              <span className="relative block aspect-[4/5] overflow-hidden">
                <SmartImage media={inspiration.street} sizes="(min-width: 1024px) 34vw, 100vw" className="absolute inset-0" />
              </span>
              <span className="hand absolute inset-x-3 bottom-1.5 truncate text-center text-base text-earth/75">Colombian colonial · Cartagena</span>
            </button>
            <Botanical kind="bougainvillea" className="absolute -left-10 -top-12 w-36" seed={5} />
          </Piece>

          {/* the first sketch */}
          <Piece progress={scrollYProgress} speed={-0.4} rotate={2} className="col-span-2 lg:absolute lg:right-[3%] lg:top-[2%] lg:w-[31%]">
            <div className="paper-plain relative p-5">
              <span aria-hidden className="tape -top-3 right-10 rotate-6" />
              <CasitaDrawing className="w-full text-earth/70" />
              <p className="hand mt-2 text-lg text-burgundy">first sketch — arches, balcony, tiled roof</p>
            </div>
          </Piece>

          {/* the Encanto idea, in notes */}
          <Piece progress={scrollYProgress} speed={0.25} rotate={-1.5} className="col-span-2 sm:col-span-1 lg:absolute lg:left-[38%] lg:top-[34%] lg:w-[25%]">
            <div className="paper-sheet relative p-6">
              <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" />
              <p className="eyebrow text-olive">Encanto-inspired</p>
              <ul className="mt-4 space-y-3">
                {inspiration.concepts.map((c) => (
                  <li key={c} className="hand flex gap-2 text-xl leading-snug text-ink/85">
                    <span className="text-burgundy">~</span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-earth/55">Ideas from the film, translated into space. No film imagery is used.</p>
            </div>
          </Piece>

          {/* candlelight, in an arch */}
          <Piece progress={scrollYProgress} speed={-0.7} rotate={3} className="col-span-1 lg:absolute lg:right-[7%] lg:top-[42%] lg:w-[16%]">
            <div className="arch relative aspect-[3/4] overflow-hidden border-[6px] border-[#fbf6ee] shadow-[0_20px_34px_-22px_rgba(43,27,24,0.6)]">
              <SmartImage media={inspiration.candle} sizes="20vw" className="absolute inset-0" />
            </div>
            <p className="hand mt-2 text-center text-lg text-earth/70">the candle — a light that stays lit</p>
          </Piece>

          {/* material samples */}
          <Piece progress={scrollYProgress} speed={0.5} rotate={-2} className="col-span-2 lg:absolute lg:left-[3%] lg:top-[64%] lg:w-[32%]">
            <div className="grid grid-cols-3 gap-3">
              {inspiration.materials.map((m, i) => (
                <figure key={m.note} className="print" style={{ transform: `rotate(${[-3, 2, -1][i]}deg)` }}>
                  <div className="relative aspect-square overflow-hidden">
                    <SmartImage media={m.media} sizes="160px" className="absolute inset-0" />
                  </div>
                  <figcaption className="hand mt-1 text-center text-base text-earth/75">{m.note}</figcaption>
                </figure>
              ))}
            </div>
          </Piece>

          {/* palette chips */}
          <Piece progress={scrollYProgress} speed={-0.3} rotate={1.5} className="col-span-2 sm:col-span-1 lg:absolute lg:left-[41%] lg:top-[76%] lg:w-[20%]">
            <div className="paper-plain p-4">
              <p className="hand text-lg text-earth/70">palette</p>
              <div className="mt-2 flex gap-1.5">
                {brand.map((c) => (
                  <span key={c} className="h-14 flex-1 rounded-[2px] shadow-inner" style={{ backgroundColor: c }} title={c} />
                ))}
              </div>
            </div>
          </Piece>

          {/* the designer's own references */}
          {inspiration.references.map((r, i) => (
            <Piece
              key={r}
              progress={scrollYProgress}
              speed={i ? 0.4 : -0.5}
              rotate={i ? -2 : 2.5}
              className={`col-span-1 lg:absolute ${i ? "lg:right-[5%] lg:top-[72%] lg:w-[18%]" : "lg:left-[38%] lg:top-[3%] lg:w-[14%]"}`}
            >
              <div className="flex aspect-[4/5] items-center justify-center border-2 border-dashed border-ink/25 bg-paper/50 p-4 text-center">
                <p className="hand text-lg leading-snug text-earth/60">
                  <Rich text={r} />
                </p>
              </div>
            </Piece>
          ))}

          <Botanical kind="banana" className="absolute left-[34%] top-[62%] hidden w-16 -rotate-12 opacity-80 lg:block" />
          <Butterfly className="left-[56%] top-[10%] hidden lg:block" color="#c47750" drift="b" delay={1} />
          <Butterfly className="right-[30%] top-[60%] hidden lg:block" color="#d9a441" drift="a" size={20} delay={2} />
          <Annotation arrow="left" arrowPosition="before" className="absolute left-[33%] top-[25%] hidden lg:flex" rotate={-4} delay={0.4}>
            where the story was found
          </Annotation>
        </div>
      </div>
    </section>
  );
}
