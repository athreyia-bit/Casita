"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { Butterfly } from "@/components/illustration/Butterfly";
import { CasitaHouse } from "@/components/illustration/CasitaHouse";
import { DottedPath } from "@/components/illustration/DottedPath";
import {
  characters,
  charactersIntro,
  designConcept,
  encantoIntro,
  heartOfFamily,
  storyRooms,
  underlyingProblem,
  type Character,
} from "@/content/encanto";
import { CharacterCards } from "./CharacterCards";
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

/** Six arched doors in the characters' colours; closed, or ajar on hover. */
function DoorArch({ c, ajar = false, small = false }: { c: Character; ajar?: boolean; small?: boolean }) {
  const swing = ajar
    ? "group-hover:[transform:rotateY(62deg)] group-focus-visible:[transform:rotateY(62deg)]"
    : "";
  const swingR = ajar
    ? "group-hover:[transform:rotateY(-62deg)] group-focus-visible:[transform:rotateY(-62deg)]"
    : "";
  return (
    <span className={`relative block rounded-t-full bg-parchment ${small ? "px-[9%] pt-[9%]" : "px-[8%] pt-[8%]"} shadow-[0_24px_34px_-26px_rgba(43,27,24,0.55)]`}>
      <span className="arch relative block aspect-[3/5] overflow-hidden" style={{ perspective: "700px" }}>
        {/* warm light behind the door */}
        <span
          aria-hidden
          className="absolute inset-0"
          style={{ background: `radial-gradient(circle at 50% 70%, #f6d9a0, ${c.color}55 55%, #4a2c27 100%)` }}
        />
        {ajar && (
          <span className="hand absolute inset-x-0 bottom-[14%] text-center text-[clamp(0.95rem,1.3vw,1.2rem)] leading-tight text-ink/80">
            a room
            <br />
            to come
          </span>
        )}
        <span
          className={`door-leaf door-leaf-l transition-transform duration-[1100ms] ease-[var(--ease-casita)] [transform:rotateY(0deg)] ${swing}`}
          style={{ backgroundColor: c.color }}
        >
          <span className="door-ring right-[10%]" />
        </span>
        <span
          className={`door-leaf door-leaf-r transition-transform duration-[1100ms] ease-[var(--ease-casita)] [transform:rotateY(0deg)] ${swingR}`}
          style={{ backgroundColor: c.color }}
        >
          <span className="door-ring left-[10%]" />
        </span>
      </span>
    </span>
  );
}

/**
 * THE INSPIRATION — Encanto as the foundation of CASITA (homepage, Chapter I).
 * Six movements: a house full of stories · one family, different burdens ·
 * under one roof but not together · the Casita · from Encanto to CASITA ·
 * every room holds a story. Copy lives in src/content/encanto.ts.
 */
export function EncantoStory() {
  const openingRef = useRef<HTMLElement>(null);
  const { scrollYProgress: openingProgress } = useScroll({ target: openingRef, offset: ["start end", "end start"] });

  const heartRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heartProgress } = useScroll({ target: heartRef, offset: ["start end", "end start"] });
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

          <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pt-6">
              <div className="space-y-5 leading-relaxed text-earth/85 md:text-[1.05rem]">
                {firstLines.map((p, i) => (
                  <Reveal key={p} delay={i * 0.06}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2}>
                <p className="mt-8 border-l-2 border-terracotta pl-5 font-serif text-2xl italic leading-snug text-burgundy md:text-[1.75rem]">
                  {lastLine}
                </p>
              </Reveal>
            </div>

            <div data-cursor="flower" className="relative grid grid-cols-2 gap-x-5 gap-y-10 lg:col-span-7 lg:block lg:h-[700px]">
              <DottedPath
                d="M60 120 C 260 40 420 220 600 160 S 880 280 820 520"
                viewBox="0 0 1000 700"
                className="absolute inset-0 hidden h-full w-full text-burgundy/50 lg:block"
                duration={3}
              />
              <Piece progress={openingProgress} speed={0.5} className="col-span-2 lg:absolute lg:left-[3%] lg:top-0 lg:w-[64%]">
                <StillPrint
                  still={encantoIntro.stills.house}
                  aspect="aspect-[4/3]"
                  rotate={-2}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  tint="#C47750"
                  art={<CasitaHouse className="w-[86%]" foreground={false} butterflies={false} animateIn={false} />}
                />
                <Botanical kind="bougainvillea" seed={5} className="absolute -left-10 -top-12 w-32" />
              </Piece>
              <Piece progress={openingProgress} speed={-0.4} className="col-span-1 lg:absolute lg:right-0 lg:top-[38%] lg:w-[38%]">
                <StillPrint
                  still={encantoIntro.stills.family}
                  rotate={3}
                  tape="right"
                  sizes="(min-width: 1024px) 26vw, 50vw"
                  tint="#722F3E"
                  art={
                    <span className="mb-[14%] flex w-[80%] items-end justify-center gap-[3%]">
                      {characters.map((c, i) => (
                        <span key={c.id} className="w-full" style={{ marginBottom: `${(i % 3) * 6}%` }}>
                          <DoorArch c={c} small />
                        </span>
                      ))}
                    </span>
                  }
                />
              </Piece>
              <Piece progress={openingProgress} speed={0.3} className="col-span-1 lg:absolute lg:bottom-0 lg:left-[12%] lg:w-[33%]">
                <StillPrint
                  still={encantoIntro.stills.courtyard}
                  aspect="aspect-square"
                  rotate={-4}
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  tint="#68734B"
                  art={
                    <span className="relative block h-full w-full">
                      <Botanical kind="bougainvillea" seed={9} className="absolute left-[6%] top-[18%] w-[56%]" />
                      <Botanical kind="banana" seed={3} flip className="absolute bottom-0 right-[4%] w-[44%]" />
                      <Botanical kind="fern" seed={7} className="absolute bottom-0 left-[8%] w-[34%]" />
                    </span>
                  }
                />
              </Piece>
              <Butterfly className="left-[58%] top-[4%] hidden lg:block" color="#c47750" drift="b" delay={1} />
              <Butterfly className="right-[8%] top-[86%] hidden lg:block" color="#d9a441" drift="a" size={20} delay={2} />
              <Annotation arrow="down-left" className="absolute right-[2%] top-[14%] hidden lg:flex" rotate={4} delay={0.4}>
                where the story was found
              </Annotation>
            </div>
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
        </div>
      </section>

      {/* ───────────── 3 · Under one roof, but not together ───────────── */}
      <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Heading eyebrow={underlyingProblem.eyebrow} title={underlyingProblem.title} size="md" />
            <div className="mt-10 space-y-4 leading-relaxed text-earth/85">
              {underlyingProblem.body.map((p, i) => (
                <Reveal key={p} delay={i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <p className="hand mt-8 text-2xl text-burgundy">{underlyingProblem.connection}</p>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7 lg:pt-10">
            {/* one roof, six closed doors */}
            <Reveal>
              <figure aria-label="One roof over six closed doors, one for each character">
                <svg viewBox="0 0 600 120" className="block w-full" aria-hidden preserveAspectRatio="none">
                  <path d="M10 118 L300 14 L590 118 Z" fill="#b4623f" />
                  {Array.from({ length: 9 }, (_, k) => (
                    <path key={k} d={`M${40 + k * 26} ${118 - (k + 1) * 9.4} L${560 - k * 26} ${118 - (k + 1) * 9.4}`} stroke="#8e4a2e" strokeWidth="1.4" opacity="0.55" />
                  ))}
                  <path d="M0 118 L300 8 L600 118" fill="none" stroke="#722f3e" strokeWidth="5" strokeLinejoin="round" />
                </svg>
                <div className="grid grid-cols-6 gap-2 bg-cream px-[3%] pb-0 pt-5 shadow-[0_30px_40px_-30px_rgba(43,27,24,0.45)] sm:gap-4">
                  {characters.map((c) => (
                    <div key={c.id}>
                      <DoorArch c={c} small />
                      <p className="hand mt-2 truncate text-center text-sm text-earth/75 sm:text-lg">{c.name}</p>
                    </div>
                  ))}
                </div>
                <div aria-hidden className="mx-[-2%] h-2.5 bg-[#c9b18f]" />
                <figcaption className="hand mt-4 text-right text-xl text-earth/70">one roof · six closed doors</figcaption>
              </figure>
            </Reveal>
            <StillPrint
              still={underlyingProblem.still}
              aspect="aspect-[16/10]"
              rotate={2.5}
              tape="right"
              sizes="(min-width: 1024px) 30vw, 80vw"
              tint="#722F3E"
              className="mx-auto mt-12 w-[80%] sm:w-[60%] lg:ml-auto lg:mr-6 lg:w-[52%]"
              art={<Botanical kind="sprig" seed={4} className="mb-[8%] w-[30%]" />}
            />
          </div>
        </div>

        <Reveal className="container-x mt-20 md:mt-28">
          <p className="mx-auto max-w-5xl text-center font-serif text-[clamp(2rem,4.6vw,4.2rem)] italic leading-[1.08] text-balance text-burgundy">
            {underlyingProblem.statement}
          </p>
        </Reveal>
      </section>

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

          {/* what the house makes possible */}
          <div className="mt-20 md:mt-28">
            <Reveal>
              <p className="hand text-2xl text-burgundy md:text-3xl">{heartOfFamily.activitiesLead}</p>
            </Reveal>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-6">
              {heartOfFamily.activities.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.06}>
                  <div
                    className="paper-plain flex h-full flex-col justify-between p-5 transition-transform duration-500 hover:-translate-y-1.5"
                    style={{ rotate: `${[-1.5, 1, -0.6, 1.4, -1, 0.8][i]}deg` }}
                  >
                    <span className="font-serif text-sm italic" style={{ color: characters[i].color }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-8 font-serif text-xl leading-snug md:text-2xl">{a}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* from the film */}
          <div className="mt-20 grid grid-cols-2 gap-x-5 gap-y-10 md:mt-28 md:grid-cols-3 md:gap-x-10">
            {heartOfFamily.stills.map((s, i) => (
              <Reveal key={s.slot} delay={i * 0.08} className={`${i === 2 ? "col-span-2 md:col-span-1" : ""} ${i === 1 ? "md:mt-12" : ""}`}>
                <StillPrint
                  still={s}
                  aspect={i === 2 ? "aspect-[16/10] md:aspect-[4/5]" : "aspect-[4/5]"}
                  rotate={[-2.5, 1.8, -1.2][i]}
                  tape={i % 2 ? "right" : "left"}
                  sizes="(min-width: 768px) 30vw, 50vw"
                  tint={["#68734B", "#C47750", "#722F3E"][i]}
                  art={
                    i === 1 ? (
                      <span className="mb-[16%] flex w-[64%] gap-[6%]">
                        {characters.slice(0, 3).map((c) => (
                          <span key={c.id} className="w-full">
                            <DoorArch c={c} small />
                          </span>
                        ))}
                      </span>
                    ) : (
                      <Botanical kind={i ? "fern" : "bougainvillea"} seed={i + 6} className="mb-[10%] w-[52%]" />
                    )
                  }
                />
              </Reveal>
            ))}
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

      {/* ───────────── 6 · Every room holds a story ───────────── */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <Heading eyebrow={storyRooms.eyebrow} title={storyRooms.title} />
            </div>
            <div className="space-y-4 leading-relaxed text-earth/80 md:col-span-5 md:col-start-8 md:self-end">
              {storyRooms.body.map((p, i) => (
                <Reveal key={p} delay={0.1 + i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <ul className="mt-16 grid grid-cols-3 gap-x-4 gap-y-10 md:mt-24 md:gap-x-6 lg:grid-cols-6">
            {characters.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.07} className={i % 2 ? "lg:mt-14" : ""}>
                <div tabIndex={0} role="group" className="group cursor-default rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-terracotta/60 focus-visible:ring-offset-4 focus-visible:ring-offset-paper" aria-label={`${c.name}: a room inspired by ${c.name}, explored in the next section`}>
                  <DoorArch c={c} ajar />
                  <div aria-hidden className="mx-[-3%] h-2 bg-[#c9b18f]" />
                  <p className="mt-4 font-serif text-sm italic" style={{ color: c.color }}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-serif text-xl leading-tight transition-colors group-hover:text-burgundy md:text-2xl">{c.name}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="relative mt-24 md:mt-32">
            <Butterfly className="left-[12%] -top-10 hidden md:block" color="#c47750" drift="a" delay={0.5} />
            <Butterfly className="right-[14%] top-4 hidden md:block" color="#d9a441" drift="b" size={20} delay={1.5} />
            <RevealText
              text={storyRooms.closing}
              as="p"
              className="mx-auto max-w-5xl text-center font-serif text-[clamp(2rem,4.4vw,4rem)] leading-[1.1]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
