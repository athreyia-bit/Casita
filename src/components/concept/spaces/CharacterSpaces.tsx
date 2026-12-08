"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { StillPrint } from "@/components/home/encanto/StillPrint";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { Butterfly } from "@/components/illustration/Butterfly";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import type { CharacterSpace } from "@/content/concept";
import { InfluenceMark, SpaceArt } from "./SpaceArt";

/**
 * The five character-inspired spaces, each told as its own visual story:
 * an arched window onto an illustrated scene, taped film stills, a
 * handwritten note, and the space's name, function and inspiration.
 */
export function CharacterSpaces({ intro, spaces }: { intro: { eyebrow: string; title: string }; spaces: CharacterSpace[] }) {
  return (
    <section className="contours relative overflow-hidden bg-sand/40 py-20 md:py-32" aria-labelledby="spaces-title">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow text-burgundy">{intro.eyebrow}</p>
            </Reveal>
            <div id="spaces-title" className="mt-4">
              <RevealText as="h3" text={intro.title} className="text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.02]" />
            </div>
          </div>
          {/* index of the five spaces */}
          <Reveal delay={0.15}>
            <ol className="flex flex-wrap gap-2">
              {spaces.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#space-${s.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-paper/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-earth/75 transition-colors hover:border-transparent hover:text-paper"
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = s.color)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "")}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="mt-16 space-y-28 md:mt-24 md:space-y-40">
          {spaces.map((s, i) => (
            <SpaceStory key={s.id} space={s} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpaceStory({ space: s, flip }: { space: CharacterSpace; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lift = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const [first, second] = s.stills;

  return (
    <article ref={ref} id={`space-${s.id}`} className="scroll-mt-28" aria-labelledby={`space-${s.id}-name`}>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* ── the picture: arched window, scene, film stills ── */}
        <div className={`group relative lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
          <Reveal className="relative mx-auto w-[86%] max-w-[460px] sm:w-[70%] lg:w-[78%]">
            <div
              className="relative rounded-t-full p-[5%] shadow-[0_40px_60px_-40px_rgba(43,27,24,0.55)] transition-transform duration-700 ease-[var(--ease-casita)] group-hover:-translate-y-1.5"
              style={{ backgroundColor: s.color }}
            >
              <div className="rounded-t-full bg-parchment p-[3.5%]">
                <div className="arch relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[var(--ease-casita)] group-hover:scale-[1.045]">
                    <SpaceArt motif={s.motif} />
                  </div>
                  {/* warm light on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle at 50% 30%, rgba(246,217,160,0.35), transparent 60%)" }}
                  />
                </div>
              </div>
              {/* sill + label */}
              <span className="absolute -bottom-3 left-1/2 h-3 w-[112%] -translate-x-1/2 rounded-sm bg-parchment shadow-sm" aria-hidden />
            </div>
            <span
              className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper shadow-sm"
              style={{ backgroundColor: s.color }}
            >
              {s.number} · {s.function}
            </span>
          </Reveal>

          {first && (
            <motion.div style={{ y: lift }} className={`absolute top-[6%] z-10 w-[40%] max-w-[210px] sm:w-[32%] ${flip ? "-left-1 lg:-left-6" : "-right-1 lg:-right-6"}`}>
              <StillPrint still={first} rotate={flip ? -5 : 5} tape={flip ? "right" : "left"} tint={s.color} sizes="220px" art={<StillArt motif={s.motif} color={s.color} />} />
            </motion.div>
          )}
          {second && (
            <div className={`absolute bottom-[-6%] z-10 w-[36%] max-w-[190px] sm:w-[28%] ${flip ? "-right-1 lg:right-0" : "-left-1 lg:left-0"}`}>
              <StillPrint still={second} aspect="aspect-[5/4]" rotate={flip ? 4 : -4} tape={flip ? "left" : "right"} tint={s.color} sizes="200px" />
            </div>
          )}

          <Annotation
            arrow={flip ? "up-right" : "up-left"}
            arrowPosition="before"
            className={`absolute -bottom-24 hidden md:flex ${flip ? "left-[6%] flex-row-reverse" : "right-[4%]"}`}
            rotate={flip ? 3 : -3}
            delay={0.3}
          >
            {s.note}
          </Annotation>
          {s.motif === "valley" && <Butterfly className="right-[18%] top-[30%] hidden lg:block" color="#c98a7a" drift="a" />}
          {s.motif === "highlands" && <Botanical kind="fern" seed={4} className="absolute -bottom-6 left-[6%] hidden w-24 lg:block" />}
        </div>

        {/* ── the words ── */}
        <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
          <Reveal>
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-6xl italic leading-none" style={{ color: s.color }}>
                {s.number}
              </span>
              <span className="h-px flex-1" style={{ backgroundColor: `${s.color}55` }} />
            </div>
            <h4 id={`space-${s.id}-name`} className="mt-5 font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] text-ink">
              {s.name}
            </h4>
            <dl className="mt-6 grid gap-4 border-y border-ink/10 py-5 sm:grid-cols-[auto_1fr] sm:gap-x-8">
              <dt className="eyebrow pt-1 text-earth/50">Function</dt>
              <dd className="font-serif text-xl">{s.function}</dd>
              <dt className="eyebrow pt-1 text-earth/50">Inspiration</dt>
              <dd className="font-serif text-xl italic leading-snug" style={{ color: s.color }}>
                {s.inspiration}
              </dd>
            </dl>
          </Reveal>
          <Reveal delay={0.12} className="mt-6 space-y-4">
            {s.body.slice(0, s.influences ? 1 : undefined).map((p) => (
              <p key={p} className="leading-relaxed text-earth/85">
                {p}
              </p>
            ))}
          </Reveal>
          {s.influences && (
            <Reveal delay={0.2} className="mt-6">
              <p className="leading-relaxed text-earth/85">{s.body[s.body.length - 1]}</p>
            </Reveal>
          )}
        </div>
      </div>

      {/* The Dune: three character influences, shown separately */}
      {s.influences && (
        <div className="mt-24 md:mt-28">
          <Reveal>
            <p className="eyebrow text-center text-burgundy">Three inspirations, one sensory room</p>
          </Reveal>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {s.influences.map((f, i) => (
              <Reveal as="li" key={f.character} delay={i * 0.1} className={i === 1 ? "md:mt-10" : ""}>
                <div
                  tabIndex={0}
                  className="group paper-plain relative h-full rounded-sm p-6 pt-8 shadow-[0_24px_40px_-30px_rgba(43,27,24,0.5)] outline-none transition-transform duration-500 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-burgundy/50"
                >
                  <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden />
                  <div className="mx-auto w-[62%] max-w-[200px]">
                    <StillPrint still={f.still} aspect="aspect-[4/5]" rotate={[-3, 2, -2][i]} tape={false} tint={f.color} sizes="200px" art={<InitialArch name={f.character} color={f.color} />} />
                  </div>
                  <div className="mt-7 flex items-center gap-4">
                    <InfluenceMark idea={f.idea} color={f.color} />
                    <div>
                      <p className="font-serif text-2xl leading-none">{f.character}</p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: f.color }}>
                        {f.idea}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 leading-relaxed text-earth/85">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

/** Stand-in art for the first film still of each space. */
function StillArt({ motif, color }: { motif: CharacterSpace["motif"]; color: string }) {
  if (motif === "highlands") {
    return (
      <svg viewBox="0 0 100 80" className="mb-0 w-full" aria-hidden>
        <path d="M0 80 L0 50 L22 28 L40 44 L60 20 L82 40 L100 30 V80Z" fill={color} opacity="0.55" />
        <path d="M0 80 L0 62 L30 48 L55 60 L80 50 L100 58 V80Z" fill={color} opacity="0.85" />
      </svg>
    );
  }
  const name = { nest: "Abuela", hearth: "Julieta", valley: "Isabela", dune: "" }[motif];
  return name ? <InitialArch name={name} color={color} /> : null;
}

function InitialArch({ name, color }: { name: string; color: string }) {
  return (
    <span className="mb-[12%] block w-[56%]">
      <span className="arch flex aspect-[3/4] items-center justify-center border-[5px] font-serif text-[clamp(1.8rem,3.4vw,2.8rem)] italic leading-none" style={{ borderColor: color, color, backgroundColor: `${color}22` }}>
        {name.charAt(0)}
      </span>
    </span>
  );
}
