import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionIndex } from "@/components/case-studies/SectionIndex";
import { Figure } from "@/components/gallery/Figure";
import { Reveal } from "@/components/motion/Reveal";
import { Rich } from "@/components/ui/Rich";
import { SmartImage } from "@/components/ui/SmartImage";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import type { CaseStudySection } from "@/content/types";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  return { title: cs ? `${cs.label ? `${cs.label}: ` : ""}${cs.title.replace(/[[\]]/g, "")} — Case Study` : "Case Study" };
}

const sections: { id: CaseStudySection; label: string }[] = [
  { id: "introduction", label: "Introduction" },
  { id: "background", label: "Location & background" },
  { id: "objectives", label: "Design objectives" },
  { id: "existing", label: "Existing conditions" },
  { id: "analysis", label: "Spatial analysis" },
  { id: "observations", label: "Key observations" },
  { id: "takeaways", label: "Design takeaways" },
  { id: "documentation", label: "Documentation" },
];

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
      <Reveal className="mb-6 flex items-baseline gap-4">
        <span className="font-serif text-sm italic text-burgundy">{String(n).padStart(2, "0")}</span>
        <h2 className="text-3xl md:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2">
      {items.map((t, i) => (
        <Reveal as="li" key={i} delay={i * 0.06} className="flex gap-4 border-b border-ink/10 py-4">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
          <span className="leading-relaxed text-earth/85">
            <Rich text={t} />
          </span>
        </Reveal>
      ))}
    </ul>
  );
}

/**
 * The URL param is read inside a Suspense boundary so the route keeps a
 * shared, instantly-navigable shell; the fallback mirrors the dark hero.
 */
export default function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  return (
    <Suspense fallback={<div data-header-dark className="min-h-[88svh] bg-ink" />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({ params }: { params: PageProps<"/case-studies/[slug]">["params"] }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const i = caseStudies.findIndex((c) => c.slug === slug);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const all = [cs.cover, ...cs.gallery];
  const p = (s: string) => <Rich text={s} />;
  const heading = (id: CaseStudySection) => cs.headings?.[id] ?? sections.find((s) => s.id === id)!.label;
  const toc = sections.map((s) => ({ id: s.id, label: heading(s.id) }));

  return (
    <article>
      {/* Hero */}
      <header data-header-dark className="relative flex min-h-[88svh] items-end overflow-hidden bg-ink text-paper">
        <SmartImage media={cs.cover} preload sizes="100vw" className="absolute inset-0" imgClassName="opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
        <div className="container-x relative pb-12 pt-32 md:pb-16">
          <Link href="/case-studies" className="eyebrow inline-flex items-center gap-2 text-paper/70 transition hover:text-candle">
            <ArrowLeft size={14} /> All case studies
          </Link>
          <div className="mt-8 flex items-end gap-6">
            <span className="font-serif text-[clamp(5rem,14vw,12rem)] italic leading-[0.8] text-candle">{String(i + 1).padStart(2, "0")}</span>
            <div className="pb-2">
              <p className="eyebrow text-paper/60 [&_.tbc]:text-paper/80">
                {cs.label ?? (cs.kind ? `${cs.kind} case study` : "Case study")} · {p(cs.typology)}
              </p>
              <h1 className="mt-3 text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.95] [&_.tbc]:text-paper">{p(cs.title)}</h1>
            </div>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-paper/20 pt-6 text-sm md:grid-cols-5">
            {(
              cs.facts ?? [
                ["Location", cs.location],
                ["Typology", cs.typology],
                ["Year", cs.year],
                ["Area", cs.area ?? "—"],
                ["Design", cs.architect ?? "—"],
              ]
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow mb-1.5 text-paper/45">{k}</dt>
                <dd className="text-paper/90 [&_.tbc]:text-rose">{p(v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <SectionIndex items={toc} />
        </aside>

        <div className="lg:col-span-9">
          <Block id="introduction" n={1} title={heading("introduction")}>
            <div className="grid gap-10 md:grid-cols-9">
              <p className="font-serif text-2xl leading-snug md:col-span-5 md:text-3xl">{p(cs.intro)}</p>
              <Figure media={cs.gallery[0]} group={all} index={1} aspect={cs.gallery[0].frame ?? "aspect-[4/5]"} className="md:col-span-4" sizes="30vw" label="Fig. 01" />
            </div>
          </Block>

          <Block id="background" n={2} title={heading("background")}>
            <p className="max-w-2xl leading-relaxed text-earth/85">{p(cs.background)}</p>
            <Figure media={cs.gallery[1] ?? cs.cover} group={all} index={2} aspect={(cs.gallery[1] ?? cs.cover).frame ?? "aspect-[16/9]"} className="mt-10" sizes="70vw" label="Fig. 02" from="left" />
          </Block>

          <Block id="objectives" n={3} title={heading("objectives")}>
            <ol className="grid gap-6 md:grid-cols-3">
              {cs.objectives.map((o, k) => (
                <Reveal as="li" key={k} delay={k * 0.08} className="bg-ivory p-6">
                  <span className="font-serif text-5xl italic text-burgundy/80">{k + 1}</span>
                  <p className="mt-4 leading-relaxed">{p(o)}</p>
                </Reveal>
              ))}
            </ol>
          </Block>

          <Block id="existing" n={4} title={heading("existing")}>
            <div className="grid gap-10 md:grid-cols-9">
              <Figure media={cs.gallery[2] ?? cs.cover} group={all} index={3} aspect={(cs.gallery[2] ?? cs.cover).frame ?? "aspect-[3/4]"} shape="arch" className="md:col-span-4" sizes="30vw" label="Fig. 03" />
              <p className="leading-relaxed text-earth/85 md:col-span-5 md:self-end">{p(cs.existingConditions)}</p>
            </div>
          </Block>

          <Block id="analysis" n={5} title={heading("analysis")}>
            <p className="max-w-2xl leading-relaxed text-earth/85">{p(cs.spatialAnalysis)}</p>
            {cs.diagrams.length > 0 && (
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {cs.diagrams.map((d, k) => (
                  <Figure key={k} media={d} group={cs.diagrams} index={k} aspect="aspect-[16/11]" fit="contain" sizes="40vw" label={`Dwg. 0${k + 1}`} />
                ))}
              </div>
            )}
          </Block>

          <Block id="observations" n={6} title={heading("observations")}>
            <List items={cs.observations} />
          </Block>

          <Block id="takeaways" n={7} title={heading("takeaways")}>
            <div className="bg-burgundy p-8 text-paper md:p-12">
              <p className="eyebrow text-paper/70">What CASITA takes forward</p>
              <ol className="mt-6 space-y-5">
                {cs.takeaways.map((t, k) => (
                  <li key={k} className="flex gap-5 font-serif text-xl leading-snug md:text-2xl [&_.tbc]:text-paper">
                    <span className="italic text-candle">{String(k + 1).padStart(2, "0")}</span>
                    {p(t)}
                  </li>
                ))}
              </ol>
            </div>
          </Block>

          <Block id="documentation" n={8} title={heading("documentation")}>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {all.map((m, k) => (
                <Figure key={k} media={m} group={all} index={k} aspect={k === 0 && !m.frame ? "aspect-[4/5]" : "aspect-square"} className={k === 0 ? "col-span-2 row-span-2" : ""} sizes="25vw" caption={false} />
              ))}
            </div>
            {cs.sheet && (
              <Figure media={cs.sheet} aspect="aspect-[1000/706]" fit="contain" className="mt-12" sizes="(min-width: 1024px) 70vw, 100vw" label="A3 sheet —" from="left" />
            )}
            {cs.sources && (
              <div className="mt-10 border-t border-ink/15 pt-6">
                <p className="eyebrow text-earth/50">Sources</p>
                <ul className="mt-3 space-y-1.5 text-sm text-earth/75">
                  {cs.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/25 underline-offset-4 transition hover:text-burgundy hover:decoration-burgundy">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Block>
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="Case study navigation" className="grid border-t border-ink/15 md:grid-cols-2">
        {[
          { cs: prev, dir: "Previous", icon: <ArrowLeft size={18} /> },
          { cs: next, dir: "Next", icon: <ArrowRight size={18} /> },
        ].map(({ cs: c, dir, icon }) => {
          const n = caseStudies.indexOf(c) + 1;
          return (
            <Link key={dir} href={`/case-studies/${c.slug}`} className="group relative block overflow-hidden bg-ink text-paper md:first:border-r md:first:border-paper/10">
              <SmartImage media={c.cover} sizes="50vw" className="absolute inset-0" imgClassName="opacity-30 group-hover:scale-105 group-hover:opacity-50" />
              <div className="relative flex min-h-64 flex-col justify-between p-8 md:min-h-80 md:p-12">
                <span className="eyebrow flex items-center gap-2 text-paper/70">
                  {dir === "Previous" && icon} {dir} · {c.label ?? "study"} {dir === "Next" && icon}
                </span>
                <span className="flex items-end gap-4">
                  <span className="font-serif text-7xl italic leading-none text-candle">{String(n).padStart(2, "0")}</span>
                  <span className="pb-2 font-serif text-3xl leading-tight [&_.tbc]:text-paper">{p(c.title)}</span>
                </span>
              </div>
            </Link>
          );
        })}
      </nav>
    </article>
  );
}
