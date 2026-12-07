"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Media } from "@/content/types";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";
import { visibleNav } from "@/content/site";
import { WindowFrame } from "@/components/illustration/WindowFrame";
import { Botanical } from "@/components/illustration/Botanical";
import { Annotation } from "@/components/illustration/Annotation";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  number: string;
  eyebrow: string;
  /** Title words; the `italic` word is set in the soft italic */
  title: string;
  italic?: string;
  intro: string;
  image: Media;
  /** Optional handwritten margin note beside the window */
  note?: string;
};

/**
 * Inner-page opener: a giant chapter numeral, an oversized title,
 * vertical running text and an arched image with parallax.
 */
export function PageHero({ number, eyebrow, title, italic, intro, image, note }: Props) {
  const chapter = visibleNav.find((n) => n.number === number);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const numY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={ref} className="contours relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <Botanical kind="fern" className="absolute -bottom-6 -left-6 w-28 opacity-60 md:w-40" />
      <div className="container-x relative grid gap-10 md:grid-cols-12">
        <motion.span
          aria-hidden
          style={{ y: numY }}
          className="pointer-events-none absolute -top-6 right-2 select-none font-serif text-[clamp(10rem,30vw,26rem)] italic leading-none text-burgundy/[0.08] md:right-8"
        >
          {chapter?.numeral ?? number}
        </motion.span>

        <div className="relative md:col-span-7 md:pt-10">
          <motion.p
            className="eyebrow flex items-center gap-3 text-burgundy"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
          >
            <span className="font-serif text-sm normal-case italic tracking-normal">Chapter {chapter?.numeral ?? number}</span>
            <span className="h-px w-10 bg-terracotta/60" />
            {chapter?.label ?? eyebrow}
          </motion.p>
          {chapter && (
            <motion.p
              className="hand mt-2 text-xl text-earth/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {eyebrow}
            </motion.p>
          )}
          <h1 className="mt-6 text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.92]">
            {title.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className={`inline-block ${w === italic ? "serif-italic text-burgundy" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.07 }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-8 max-w-lg text-[15px] leading-relaxed text-earth/80 md:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.7 }}
          >
            <Rich text={intro} />
          </motion.p>
        </div>

        <div className="relative md:col-span-4 md:col-start-9">
          {/* the chapter opens through one of the Casita's windows */}
          <WindowFrame shape="arch" flowers="right" aspect="aspect-[4/5] md:aspect-[3/4]">
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <SmartImage media={image} preload sizes="(min-width: 768px) 33vw, 100vw" className="absolute inset-0" />
            </motion.div>
          </WindowFrame>
          {note && (
            <Annotation arrow="up-right" arrowPosition="before" className="absolute -bottom-16 left-[6%] hidden max-w-[17rem] md:flex" delay={1.4} rotate={-4}>
              {note}
            </Annotation>
          )}
          <span className="vertical-text eyebrow absolute -left-8 bottom-0 hidden text-earth/40 lg:block">
            CASITA — Chapter {chapter?.numeral ?? number}
          </span>
        </div>
      </div>
    </section>
  );
}
