"use client";

import { ArrowRight } from "lucide-react";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { Butterfly } from "@/components/illustration/Butterfly";
import { DottedPath } from "@/components/illustration/DottedPath";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import {
  conceptClosing,
  conceptEvolution,
  evolutionPhases,
  evolutionSteps,
  spatialTranslation,
} from "@/content/concept";

/** Colour of each step's arch, moving from the question, through the film, into the building. */
const stepColors = ["#4a2c27", "#722F3E", "#8d5a3b", "#C47750", "#B5843C", "#8F9773", "#68734B"];

/**
 * 3.1 — the concept's evolution: the designer's text, then a seven-step
 * graphic that travels from the original question, through the film's
 * emotional narrative, to the architectural concept.
 */
export function ConceptEvolution() {
  const [lead, ...rest] = conceptEvolution.body;
  const result = rest.pop()!;

  return (
    <>
      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <p className="font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] leading-snug text-ink">{lead}</p>
        </Reveal>
        <div className="space-y-5 md:col-span-6 md:col-start-7">
          {rest.map((p, i) => (
            <Reveal key={p} delay={0.05 * i}>
              <p className="leading-relaxed text-earth/85">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="relative mx-auto mt-16 max-w-4xl border-l-2 border-burgundy/60 pl-6 md:mt-24 md:pl-10">
        <p className="eyebrow text-earth/50">The result</p>
        <p className="mt-3 font-serif text-[clamp(1.5rem,2.8vw,2.4rem)] italic leading-snug text-burgundy">{result}</p>
      </Reveal>

      <EvolutionDiagram />
    </>
  );
}

function EvolutionDiagram() {
  const phases = (Object.keys(evolutionPhases) as (keyof typeof evolutionPhases)[]).map((k) => ({
    key: k,
    label: evolutionPhases[k],
    count: evolutionSteps.filter((s) => s.phase === k).length,
  }));

  return (
    <figure className="relative mt-20 md:mt-28">
      <div className="paper-sheet relative rounded-sm px-5 pb-10 pt-12 shadow-[0_30px_50px_-40px_rgba(43,27,24,0.55)] md:px-10 md:pb-14">
        <span className="tape -top-3 left-10 -rotate-3" aria-hidden />
        <span className="tape -top-3 right-12 rotate-3" aria-hidden />

        {/* phase bands (desktop) */}
        <div className="hidden lg:grid" style={{ gridTemplateColumns: phases.map((p) => `${p.count}fr`).join(" ") }}>
          {phases.map((p, i) => (
            <div key={p.key} className={`border-b-2 pb-3 text-center ${["border-earth/40", "border-terracotta/70", "border-olive/70"][i]}`}>
              <span className="eyebrow text-earth/60">{p.label}</span>
            </div>
          ))}
        </div>

        <div className="relative">
          <DottedPath
            d="M20 60 C 90 20 150 100 220 60 S 350 20 420 60 S 550 100 620 60 S 750 20 780 60"
            viewBox="0 0 800 120"
            className="pointer-events-none absolute inset-x-[4%] top-[18px] hidden h-[90px] w-[92%] lg:block"
          />
          <ol className="relative mt-4 grid gap-6 lg:mt-10 lg:grid-cols-7 lg:gap-3">
            {evolutionSteps.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.07}>
                {/* mobile: phase label where a phase begins */}
                {(i === 0 || evolutionSteps[i - 1].phase !== s.phase) && (
                  <p className="eyebrow mb-4 mt-4 text-earth/55 first:mt-0 lg:hidden">{evolutionPhases[s.phase]}</p>
                )}
                <div className="group flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  <span
                    className="arch relative flex h-[68px] w-[52px] shrink-0 items-center justify-center border-[3px] font-serif text-lg italic shadow-[0_12px_18px_-14px_rgba(43,27,24,0.6)] transition-transform duration-500 group-hover:-translate-y-1.5 lg:h-[88px] lg:w-[66px] lg:text-xl"
                    style={{ borderColor: stepColors[i], color: stepColors[i], backgroundColor: "#f6eee1" }}
                  >
                    {i + 1}
                  </span>
                  <div className="lg:mt-5">
                    <p className="font-serif text-xl leading-tight lg:text-[1.35rem]">{s.label}</p>
                    <p className="mt-1.5 text-[13.5px] leading-snug text-earth/75">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Annotation arrow="up-left" className="absolute -bottom-6 right-[6%] hidden lg:flex" rotate={-2} delay={0.4}>
          from a story to a building
        </Annotation>
      </div>
      <figcaption className="mt-4 text-[12px] text-earth/60">
        <span className="font-serif italic text-burgundy">Fig. 3.1</span> · Concept evolution, from the original question to Casita
      </figcaption>
    </figure>
  );
}

/**
 * "In Encanto / In Casita": how the film's emotional ideas became
 * architectural functions, then the closing concept statement.
 */
export function SpatialTranslation() {
  const t = spatialTranslation;
  return (
    <>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow text-burgundy">{t.eyebrow}</p>
          </Reveal>
          <RevealText as="h3" text={t.title} className="mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02]" />
          <Reveal delay={0.15} className="relative mt-8 hidden lg:block">
            <Botanical kind="bougainvillea" seed={5} className="w-40" />
          </Reveal>
        </div>

        <figure className="lg:col-span-8">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">How ideas from Encanto translate into spaces in Casita</caption>
            <thead>
              <tr className="border-b border-ink/20">
                <th scope="col" className="eyebrow w-[40%] pb-4 font-normal text-earth/55">
                  {t.headers[0]}
                </th>
                <th scope="col" className="w-[12%] pb-4">
                  <span className="sr-only">becomes</span>
                </th>
                <th scope="col" className="eyebrow pb-4 font-normal text-burgundy">
                  {t.headers[1]}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([film, space], i) => (
                <tr key={film} className="group border-b border-ink/10 transition-colors hover:bg-paper/70">
                  <th scope="row" className="py-5 pr-3 align-top font-normal md:py-6">
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-sm italic text-earth/45">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-serif text-xl italic leading-snug text-earth/85 md:text-2xl">{film}</span>
                    </span>
                  </th>
                  <td className="py-5 align-top md:py-6" aria-hidden>
                    <span className="mt-3 flex items-center text-terracotta">
                      <span className="h-px w-5 border-t border-dashed border-terracotta/70 transition-all duration-500 group-hover:w-9 md:w-8 md:group-hover:w-12" />
                      <ArrowRight size={14} className="-ml-1 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </td>
                  <td className="py-5 align-top leading-relaxed text-ink md:py-6 md:text-[17px]">{space}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <figcaption className="mt-4 text-[12px] text-earth/60">
            <span className="font-serif italic text-burgundy">Fig. 3.2</span> · Spatial translation: the film&rsquo;s emotional ideas as architectural functions
          </figcaption>
        </figure>
      </div>

      {/* closing concept statement */}
      <div className="relative mx-auto mt-28 max-w-5xl text-center md:mt-40">
        <Butterfly className="left-[4%] top-[-30px] hidden md:block" color="#c47750" drift="a" />
        <Butterfly className="right-[6%] top-[40%] hidden md:block" color="#d9a441" drift="b" size={20} delay={1.5} />
        <RevealText as="p" text={conceptClosing.statement} className="font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.12] text-ink" />
        <Reveal delay={0.3} className="mx-auto mt-10 max-w-2xl">
          <p className="hand text-[1.45rem] leading-snug text-burgundy">{conceptClosing.note}</p>
        </Reveal>
      </div>
    </>
  );
}
