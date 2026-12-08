"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { Butterfly } from "@/components/illustration/Butterfly";
import { CasitaHouse } from "@/components/illustration/CasitaHouse";
import { DottedPath } from "@/components/illustration/DottedPath";
import { characters, charactersIntro, designConcept, encantoIntro, heartOfFamily } from "@/content/encanto";
import { CharacterCards } from "./CharacterCards";
import { FamilyClip } from "./FamilyClip";
import { StillPrint } from "./StillPrint";

/** A scrapbook piece that drifts at its own speed as the page scrolls (large screens). */
function Piece({
  progress,
  speed,
  className = "",
  children,
}: {
  progress: MotionValue<number>;
  speed: number;
  className?: string;
  children: ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [speed * 50, speed * -50]);
  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

function Heading({ eyebrow, title, size = "lg" }: { eyebrow: string; title: string; size?: "lg" | "md" }) {
  return (
    <>
      <p className="eyebrow text-burgundy">{eyebrow}</p>
      <RevealText
        text={title}
        as="h2"
        className={`mt-5 leading-[0.98] ${size === "lg" ? "text-[clamp(2.6rem,6vw,5.6rem)]" : "text-[clamp(2.3rem,4.8vw,4.4rem)]"}`}
      />
    </>
  );
}

/**
 * THE INSPIRATION — Encanto as the foundation of CASITA (homepage, Chapter I).
 * A house full of stories · one family, different burdens · the Family
 * Madrigal clip · the Casita · from Encanto to CASITA.
 * Copy lives in src/content/encanto.ts.
 */
export function EncantoStory() {
  const openingRef = useRef<HTMLElement>(null);
  const { scrollYProgress: openingProgress } = useScroll({ target: openingRef, offset: ["start end", "end start"] });

  const heartRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heartProgress } = useScroll({ target: heartRef, offset: ["start end", "end start"] });
  const [house, doors, courtyard, tiles, family, rebuilding] = encantoIntro.stills;
  const doorProgress = useTransform(heartProgress, [0.2, 0.5], [0, 1]);

  const firstLines = encantoIntro.body.slice(0, -1);
  const lastLine = encantoIntro.body[encantoIntro.body.length - 1];

  return (
    <>
      {/* ───────────── 1 · A house full of stories ───────────── */}
      <section ref={openingRef} id="inspiration" className="contours relative overflow-hidden pb-20 pt-24 md:pb-28 md:pt-36">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <Heading eyebrow={encantoIntro.eyebrow} title={encantoIntro.title} />
            </div>
            <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
              <p className="font-serif text-2xl leading-snug text-ink/90 md:text-[1.7rem]">{encantoIntro.lead}</p>
            </Reveal>
          </div>

          {/* the film — six stills, taped into the scrapbook */}
          <div data-cursor="flower" className="relative mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:mt-20 lg:block lg:h-[760px]">
            <DottedPath
              d="M80 140 C 300 40 520 260 640 180 S 900 300 860 600"
              viewBox="0 0 1000 760"
              className="absolute inset-0 hidden h-full w-full text-burgundy/45 lg:block"
              duration={3}
            />
            <Piece progress={openingProgress} speed={0.4} className="relative col-span-2 lg:absolute lg:left-0 lg:top-0 lg:w-[46%]">
              <StillPrint still={house} aspect="aspect-[4/3]" rotate={-1.5} sizes="(min-width: 1024px) 46vw, 100vw" tint="#C47750" />
              <Botanical kind="bougainvillea" seed={5} className="absolute -left-10 -top-12 w-32" />
            </Piece>
            <Piece progress={openingProgress} speed={-0.3} className="col-span-1 lg:absolute lg:left-[50%] lg:top-[1%] lg:w-[24%]">
              <StillPrint still={doors} rotate={2.5} tape="right" sizes="(min-width: 1024px) 24vw, 50vw" tint="#722F3E" />
            </Piece>
            <Piece progress={openingProgress} speed={0.5} className="col-span-1 lg:absolute lg:right-0 lg:top-[9%] lg:w-[21%]">
              <StillPrint still={courtyard} aspect="aspect-square" rotate={-3} sizes="(min-width: 1024px) 21vw, 50vw" tint="#68734B" />
            </Piece>
            <Piece progress={openingProgress} speed={-0.4} className="col-span-2 lg:absolute lg:left-[48%] lg:top-[53%] lg:w-[29%]">
              <StillPrint still={tiles} aspect="aspect-[4/3]" rotate={-2} sizes="(min-width: 1024px) 29vw, 100vw" tint="#B5843C" />
            </Piece>
            <Piece progress={openingProgress} speed={0.3} className="col-span-1 lg:absolute lg:bottom-0 lg:left-[5%] lg:w-[31%]">
              <StillPrint still={family} aspect="aspect-[16/10]" rotate={1.8} tape="right" sizes="(min-width: 1024px) 31vw, 50vw" tint="#722F3E" />
            </Piece>
            <Piece progress={openingProgress} speed={-0.2} className="relative col-span-1 lg:absolute lg:bottom-0 lg:right-[1%] lg:w-[19%]">
              <StillPrint still={rebuilding} rotate={3} sizes="(min-width: 1024px) 19vw, 50vw" tint="#C47750" />
              <Botanical kind="fern" seed={7} flip className="absolute -bottom-6 -right-8 w-24 opacity-80" />
            </Piece>
            <Butterfly className="left-[44%] top-[2%] hidden lg:block" color="#c47750" drift="b" delay={1} />
            <Butterfly className="left-[38%] top-[86%] hidden lg:block" color="#d9a441" drift="a" size={20} delay={2} />
            <Annotation arrow="up-left" arrowPosition="before" className="absolute left-[37%] top-[62%] hidden w-[12%] lg:flex" rotate={-4} delay={0.4}>
              where the story was found
            </Annotation>
          </div>

          {/* the story */}
          <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12">
            <div className="space-y-5 leading-relaxed text-earth/85 md:text-[1.05rem] lg:col-span-6">
              {firstLines.map((p, i) => (
                <Reveal key={p} delay={i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 lg:self-center">
              <p className="border-l-2 border-terracotta pl-5 font-serif text-2xl italic leading-snug text-burgundy md:text-[1.75rem]">
                {lastLine}
              </p>
            </Reveal>
          </div>

          {/* the foundation */}
          <Reveal className="mt-20 grid gap-6 border-t border-ink/15 pt-10 md:mt-28 md:grid-cols-12">
            <p className="eyebrow text-burgundy md:col-span-3">The foundation of CASITA</p>
            <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.2] text-balance text-ink md:col-span-9">
              {encantoIntro.foundation}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── 2 · One family, different burdens ───────────── */}
      <section className="relative py-24 md:py-32">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <Heading eyebrow={charactersIntro.eyebrow} title={charactersIntro.title} size="md" />
            </div>
            <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
              <p className="leading-relaxed text-earth/80">{charactersIntro.body}</p>
            </Reveal>
          </div>
          <div className="mt-14 md:mt-20">
            <CharacterCards list={characters} />
          </div>
          <Reveal className="mt-12 md:mt-20">
            <p className="max-w-2xl text-[13px] italic leading-relaxed text-earth/60">{charactersIntro.note}</p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── 3 · The Family Madrigal (film clip) ───────────── */}
      <FamilyClip />

      {/* ───────────── 4 · The Casita — the heart of the family ───────────── */}
      <section ref={heartRef} className="contours relative overflow-hidden py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="relative lg:col-span-6">
              <CasitaHouse doorProgress={doorProgress} className="w-full" butterflies />
              <Annotation arrow="up-right" className="absolute -bottom-10 left-[18%] z-10 hidden md:flex" rotate={-3} delay={0.3}>
                the heart of the family
              </Annotation>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Heading eyebrow={heartOfFamily.eyebrow} title={heartOfFamily.title} />
              <div className="mt-10 space-y-4 leading-relaxed text-earth/85">
                {heartOfFamily.body.map((p, i) => (
                  <Reveal key={p} delay={i * 0.06}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <Reveal className="mt-20 md:mt-28">
            <p className="mx-auto max-w-4xl text-center font-serif text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.12] text-balance">
              {heartOfFamily.statement}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── 5 · From Encanto to CASITA ───────────── */}
      <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Heading eyebrow={designConcept.eyebrow} title={designConcept.title} size="md" />
            <div className="mt-10 space-y-4 leading-relaxed text-earth/85">
              {designConcept.body.map((p, i) => (
                <Reveal key={p} delay={i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2.5">
              {designConcept.qualities.map((q) => (
                <span key={q} className="hand rounded-full border border-burgundy/40 px-4 py-1 text-lg text-burgundy">
                  {q}
                </span>
              ))}
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <dl className="divide-y divide-ink/15 border-y border-ink/15">
              <div className="grid grid-cols-2 gap-6 py-4">
                <dt className="eyebrow text-earth/50">Instead of</dt>
                <dd className="eyebrow text-burgundy">CASITA</dd>
              </div>
              {designConcept.translation.slice(0, 2).map((t, i) => (
                <Reveal key={t.from} delay={i * 0.1} className="grid grid-cols-2 gap-6 py-6">
                  <dt className="text-earth/60 line-through decoration-earth/30">{t.from}</dt>
                  <dd className="font-serif text-xl leading-snug">{t.to}</dd>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={0.2}>
              <p className="paper-sheet relative mt-12 p-7 font-serif text-[clamp(1.35rem,2.2vw,1.9rem)] italic leading-snug text-ink/90 md:p-9">
                <span aria-hidden className="tape -top-3 left-10 -rotate-3" />
                {designConcept.closing}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
