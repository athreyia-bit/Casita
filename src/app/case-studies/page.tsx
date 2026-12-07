import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyIndex } from "@/components/case-studies/CaseStudyIndex";
import { Reveal } from "@/components/motion/Reveal";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHero } from "@/components/sections/PageHero";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { caseStudies, caseStudiesIntro } from "@/content/caseStudies";
import { photos } from "@/content/media";

export const metadata: Metadata = { title: "II · The Discovery — Case Studies" };

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        number="02"
        eyebrow="Case studies"
        title="Learning from precedent."
        italic="precedent."
        intro={caseStudiesIntro.body}
        image={photos.exteriorTimber}
        note="learning from those who built before"
      />

      {/* Triptych — image-led way into each study */}
      <section className="container-x pb-20 md:pb-32">
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {caseStudies.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.1} className={i === 1 ? "md:mt-20" : ""}>
              <Link href={`/case-studies/${s.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <SmartImage media={s.cover} sizes="(min-width:768px) 33vw, 100vw" imgClassName="group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0" />
                  <span className="absolute left-5 top-4 font-serif text-7xl italic leading-none text-paper/90 md:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-x-5 bottom-5 text-paper">
                    <p className="eyebrow text-paper/70 [&_.tbc]:text-paper/80">
                      <Rich text={s.label ?? s.location} />
                    </p>
                    <p className="mt-2 font-serif text-3xl leading-tight [&_.tbc]:text-paper">
                      <Rich text={s.title} />
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-12">
        <SectionHeading number="2.1" eyebrow="Index of studies" title="Precedents, studied closely." intro="Open a study for a summary, or step into the full case study for analysis, observations and takeaways." />
        <div className="mt-14 md:mt-20">
          <CaseStudyIndex studies={caseStudies} />
        </div>
      </section>

      <NextChapter current="/case-studies" />
    </>
  );
}
