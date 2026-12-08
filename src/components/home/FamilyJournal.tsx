import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Rich } from "@/components/ui/Rich";
import { SmartImage } from "@/components/ui/SmartImage";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { CasitaDrawing } from "@/components/sections/CasitaDrawing";
import { UserGroups } from "./UserGroups";
import { problemIdentification, research, userAnalysis } from "@/content/home";

/** A small page heading in the journal's voice */
function PageHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3">
      <h3 className="text-[clamp(1.6rem,2.6vw,2.3rem)] leading-none">{title}</h3>
      <span className="font-serif text-sm italic text-earth/50">p. {n}</span>
    </div>
  );
}

/**
 * "Understanding the Family" — the research set out as pages of an
 * architectural research journal: problem identification, data
 * collection and user analysis. Copy lives in src/content/home.ts.
 */
export function FamilyJournal() {
  return (
    <section id="research" className="relative overflow-hidden bg-sand/45 py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-burgundy">The Foundation · Research journal</p>
            <RevealText text="Understanding the family." as="h2" className="mt-5 text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.95]" />
          </div>
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="leading-relaxed text-earth/80">
              <Rich text={research.intro} />
            </p>
          </Reveal>
        </div>

        {/* ── the open journal: two facing pages ───────── */}
        <div className="relative mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:gap-0">
          {/* left page — problem identification */}
          <Reveal className="paper-sheet relative p-7 md:-rotate-[0.7deg] md:p-10 md:pr-14">
            <PageHead n="01" title={problemIdentification.title} />
            <p className="mt-4 font-serif text-xl italic text-burgundy">{problemIdentification.subtitle}</p>
            <p className="mt-5 leading-relaxed text-earth/80">{problemIdentification.intro}</p>
            <p className="hand mt-8 text-xl text-earth/60">barriers to connection —</p>
            <ol className="mt-3 space-y-5">
              {problemIdentification.points.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[2rem_1fr] items-baseline gap-2">
                  <span className="hand text-2xl text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-xl leading-snug">{p.title}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-earth/80">{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-l-2 border-burgundy/60 pl-5">
              <p className="eyebrow text-burgundy">Design opportunity</p>
              <p className="mt-2 font-serif text-[1.3rem] italic leading-snug text-ink">{problemIdentification.opportunity}</p>
            </div>
            <div className="mt-10 grid grid-cols-[1.1fr_1fr] items-end gap-6">
              <figure className="print relative -rotate-2">
                <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 rotate-3" />
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage media={problemIdentification.image} sizes="240px" className="absolute inset-0" imgClassName="sepia-[0.25]" />
                </div>
                <figcaption className="hand absolute inset-x-0 bottom-1.5 text-center text-base text-earth/70">{problemIdentification.imageCaption}</figcaption>
              </figure>
              <div className="relative">
                <CasitaDrawing className="w-full text-earth/75" />
                <p className="hand mt-1 text-center text-base text-earth/60">{problemIdentification.sketchNote}</p>
              </div>
            </div>
            {/* binding shadow */}
            <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-10 bg-gradient-to-l from-ink/10 to-transparent md:block" />
          </Reveal>

          {/* right page — data collection */}
          <Reveal delay={0.15} className="paper-sheet relative p-7 md:rotate-[0.5deg] md:p-10 md:pl-14">
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 bg-gradient-to-r from-ink/10 to-transparent md:block" />
            <PageHead n="02" title="Data collection" />
            <p className="mt-4 font-serif text-xl italic text-burgundy">{research.title}</p>
            <ul className="mt-6">
              {research.methods.map((m, i) => (
                <li key={m.name} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-dashed border-ink/15 py-3.5 sm:grid-cols-[2rem_10rem_1fr]">
                  <span className="font-serif text-sm italic text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-xl">{m.name}</span>
                  <span className="col-start-2 text-sm text-earth/75 sm:col-start-3">
                    {m.detail}
                    {m.list && (
                      <span className="mt-2 block space-y-1">
                        {m.list.map((x) => (
                          <span key={x} className="block font-serif text-[15px] italic text-ink/85">
                            — {x}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="hand mt-10 text-xl text-earth/60">research scope —</p>
            <div className="mt-3 grid grid-cols-3 divide-x divide-ink/15 border-y border-ink/15">
              {research.figures.map((f) => (
                <div key={f.label} className="px-2 py-6 text-center">
                  <p className="font-serif text-5xl leading-none text-burgundy md:text-6xl">{f.value}</p>
                  <p className="mt-3 text-[11px] uppercase leading-snug tracking-[0.14em] text-earth/65">{f.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-earth/55">
              {research.notConducted.map((x) => (
                <span key={x}>
                  {x}: <span className="text-earth/80">not conducted</span>
                </span>
              ))}
            </p>
            <Botanical kind="fern" className="absolute -bottom-8 -right-6 w-24 opacity-70" />
          </Reveal>

          <Annotation arrow="down" className="absolute -top-14 left-[44%] hidden md:flex" rotate={4}>
            from the fieldwork
          </Annotation>
        </div>

        {/* ── page three — user analysis ───────────────── */}
        <Reveal className="paper-plain relative mt-10 p-7 md:mt-16 md:p-12">
          <span aria-hidden className="tape -top-3 right-14 rotate-[5deg]" />
          <PageHead n="03" title={userAnalysis.title} />
          <p className="mt-6 max-w-2xl leading-relaxed text-earth/80">
            <Rich text={userAnalysis.intro} />
          </p>
          <div className="mt-10">
            <UserGroups />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
