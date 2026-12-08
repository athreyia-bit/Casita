import { Figure } from "@/components/gallery/Figure";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { problem, story } from "@/content/home";

/**
 * Chapter I opens with the problem, set as a cool, rigid, clinical page.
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
      </div>
    </section>
  );
}
