import { ChapterDoors } from "@/components/home/ChapterDoors";
import { HomeHero } from "@/components/home/HomeHero";
import { EncantoStory } from "@/components/home/encanto/EncantoStory";
import { EnterCasita } from "@/components/home/EnterCasita";
import { FamilyJournal } from "@/components/home/FamilyJournal";
import { StoryBehind } from "@/components/home/StoryBehind";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Figure } from "@/components/gallery/Figure";
import { Annotation } from "@/components/illustration/Annotation";
import { Marquee } from "@/components/sections/Marquee";
import { NextChapter } from "@/components/sections/NextChapter";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { healingConcept, insights, philosophy, values } from "@/content/home";
import { photos } from "@/content/media";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee words={values} />

      {/* CHAPTER I — the story behind CASITA (problem ↔ solution) */}
      <StoryBehind />

      {/* Design philosophy */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-6 text-burgundy">Design philosophy</p>
            <blockquote className="font-serif text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.12]">
              <span className="serif-italic text-burgundy">&ldquo;</span>
              {philosophy.quote}
              <span className="serif-italic text-burgundy">&rdquo;</span>
            </blockquote>
            <p className="eyebrow mt-6 text-earth/50">— {philosophy.attribution}</p>
          </Reveal>
          <div className="grid gap-x-8 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {philosophy.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="border-t border-ink/15 py-6">
                <span className="font-serif text-sm italic text-burgundy">{p.n}.</span>
                <h3 className="mt-2 text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-earth/75">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Family healing */}
      <section className="container-x py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Figure media={{ ...healingConcept.image, caption: "The family is the client" }} aspect="aspect-[3/4]" shape="arch" label="Fig. 03" />
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-24">
            <SectionHeading number="I" eyebrow="The healing concept" title={healingConcept.title} align="left" />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-lg leading-relaxed text-earth/80">{healingConcept.body}</p>
            </Reveal>
          </div>
        </div>
        {/* The journey — horizontal on large screens, a vertical timeline on phones */}
        <div className="relative mt-20 md:mt-28">
          <div aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-ink/15 lg:block" />
          <div aria-hidden className="absolute bottom-0 left-[11px] top-[11px] w-px bg-ink/15 lg:hidden" />
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-10 xl:gap-12">
            {healingConcept.steps.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.12} className="relative grid grid-cols-[23px_1fr] gap-x-6 md:gap-x-8 lg:block">
                <span className="relative z-10 block h-[23px] w-[23px] rounded-full border border-terracotta bg-paper">
                  <span className="absolute inset-[6px] rounded-full bg-terracotta" />
                </span>
                <div className="max-w-xl">
                  <p className="font-serif text-sm italic text-burgundy lg:mt-6">Step {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-3xl md:text-4xl">{s.label}</h3>
                  <p className="mt-3 font-serif text-lg italic leading-snug text-ink/85">{s.intro}</p>
                  <p className="mt-3 text-sm leading-relaxed text-earth/75">
                    <Rich text={s.body} />
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Understanding the family — research journal (problem identification, data collection, user analysis) */}
      <FamilyJournal />

      {/* Key insights */}
      <section className="relative overflow-hidden bg-ink py-24 text-paper md:py-36">
        <div className="absolute inset-0 opacity-25">
          <SmartImage media={photos.candle} sizes="100vw" className="absolute inset-0" imgClassName="blur-sm" />
        </div>
        <div className="container-x relative">
          <SectionHeading number="I" eyebrow="Key insights" title="What shaped the design." tone="dark" />
          <ol className="mt-16 grid gap-x-12 md:mt-20 md:grid-cols-2">
            {insights.map((s, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="flex gap-6 border-t border-paper/15 py-8">
                <span className="font-serif text-5xl italic leading-none text-candle">{i + 1}</span>
                <p className="font-serif text-xl leading-snug text-balance text-paper/90 md:text-2xl [&_.tbc]:text-rose">
                  <Rich text={s} />
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* The inspiration — Encanto as the foundation of CASITA (six movements) */}
      <EncantoStory />

      {/* Enter CASITA — the approach and the model placeholder */}
      <EnterCasita />

      {/* Explore the project — five chapters, five doors */}
      <section id="explore" className="contours py-24 md:py-36">
        <div className="container-x">
          <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="eyebrow text-burgundy">Explore the project</p>
              <RevealText text="Every door opens a chapter." className="mt-5 text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[0.98]" />
            </div>
            <Reveal delay={0.2} className="md:col-span-3 md:col-start-10 md:self-end">
              <p className="text-sm leading-relaxed text-earth/75">
                Like the doors of the Casita, each part of the project opens onto a room of its own. Step through.
              </p>
            </Reveal>
          </div>
          <ChapterDoors />
          <Annotation arrow="up-left" arrowPosition="before" className="mt-14 justify-center" rotate={-2}>
            hover a door to peek inside
          </Annotation>
        </div>
      </section>

      <NextChapter current="/" />
    </>
  );
}
