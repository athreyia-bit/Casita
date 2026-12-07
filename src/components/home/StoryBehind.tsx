import { Figure } from "@/components/gallery/Figure";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { DottedPath } from "@/components/illustration/DottedPath";
import { WindowFrame } from "@/components/illustration/WindowFrame";
import { problem, solution, story } from "@/content/home";

/**
 * Chapter I opens with two contrasting spreads: the problem, set as a
 * cool, rigid, clinical page; and the solution, set as a warm page seen
 * through one of the Casita's windows. A dotted path leads from one to
 * the other.
 */
export function StoryBehind() {
  return (
    <section id="story" className="relative scroll-mt-0 overflow-hidden pb-24 pt-28 md:pb-36 md:pt-36">
      <Botanical kind="sprig" className="absolute left-0 top-2 w-14 -rotate-12 opacity-80 md:left-4 md:w-20" seed={11} />

      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-burgundy">
              <span className="font-serif text-sm normal-case italic tracking-normal">Chapter I</span>
              <span className="h-px w-10 bg-terracotta/60" />
              The Foundation
            </p>
            <RevealText text={story.title} as="h2" className="mt-5 text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95]" />
          </div>
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="leading-relaxed text-earth/80">{story.intro}</p>
          </Reveal>
        </div>

        {/* ── THE PROBLEM: cool, rigid, clinical ─────────── */}
        <div className="relative mt-20 md:mt-28">
          <div className="grid gap-10 bg-[#e4e0da] p-6 text-[#3b3836] md:grid-cols-12 md:p-12">
            <div className="md:col-span-5">
              <p className="eyebrow inline-block border border-[#3b3836]/40 px-2.5 py-1 text-[#3b3836]/70">The problem</p>
              <h3 className="mt-6 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02]">
                {problem.title.split(` ${problem.emphasis} `)[0]} <em className="serif-italic">{problem.emphasis}</em>{" "}
                {problem.title.split(` ${problem.emphasis} `)[1]}
              </h3>
              <p className="mt-6 text-[15px] leading-relaxed text-[#3b3836]/80">{problem.body}</p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <div className="[&_img]:grayscale [&_img]:contrast-[0.92]">
                <Figure media={{ ...problem.image, caption: story.problemCaption }} aspect="aspect-[16/10]" label="Fig. 0.1 —" sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <ol className="mt-8 border-t border-[#3b3836]/25">
                {problem.points.map((p, i) => (
                  <Reveal as="li" key={i} delay={i * 0.08} className="grid grid-cols-[3rem_1fr] gap-3 border-b border-[#3b3836]/25 py-4 text-[15px]">
                    <span className="font-mono text-xs leading-6 text-[#3b3836]/50">{String(i + 1).padStart(2, "0")}</span>
                    <span>{p}</span>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
          <Annotation arrow="up-left" arrowPosition="before" tone="text-[#3b3836]" className="absolute -bottom-12 right-4 md:right-16" rotate={-3}>
            one room, one voice at a time
          </Annotation>
        </div>

        {/* ── the path between them ─────────────────────── */}
        <div className="relative mx-auto h-32 w-full max-w-3xl text-burgundy md:h-48">
          <DottedPath d="M330 6 C 310 90 150 50 110 120 S 70 180 60 198" viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" />
          <Annotation className="absolute right-[4%] top-[50%] md:right-[16%]" delay={0.6} rotate={-5}>
            what if it felt like home?
          </Annotation>
        </div>

        {/* ── THE SOLUTION: warm, open, lived-in ────────── */}
        <div className="relative grid items-center gap-12 md:grid-cols-12">
          <div className="relative md:col-span-5 md:col-start-1">
            <WindowFrame shape="arch" flowers="left" aspect="aspect-[4/5]">
              <SmartImage media={solution.image} sizes="(min-width: 768px) 40vw, 100vw" className="absolute inset-0" />
            </WindowFrame>
            <p className="mt-6 font-serif text-sm italic text-earth/60">Fig. 02 — {story.solutionCaption}</p>
          </div>

          <Reveal className="paper-sheet relative rotate-[0.6deg] p-8 md:col-span-6 md:col-start-7 md:p-12">
            <span aria-hidden className="tape -top-3 left-10 rotate-[-4deg]" />
            <p className="eyebrow text-olive">The solution</p>
            <h3 className="mt-5 text-[clamp(2rem,3.8vw,3.6rem)] leading-[1.02]">
              {solution.title.split(" ").slice(0, -3).join(" ")}{" "}
              <span className="serif-italic text-burgundy">{solution.title.split(" ").slice(-3).join(" ")}</span>
            </h3>
            <p className="mt-6 leading-relaxed text-earth/80">{solution.body}</p>
            <ul className="mt-8 space-y-3">
              {story.solutionPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px]">
                  <span aria-hidden className="arch mt-1 h-4 w-3 shrink-0 border border-burgundy bg-terracotta/30" />
                  {p}
                </li>
              ))}
            </ul>
            <Annotation arrow="up-left" arrowPosition="before" className="mt-8" delay={0.5} rotate={-2} tone="text-olive">
              activity before conversation
            </Annotation>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
