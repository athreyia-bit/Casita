import type { Metadata } from "next";
import { LabLoader } from "@/components/lighting/LabLoader";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { lightingIntro, spaceLighting } from "@/content/lighting";

/* Work in progress: not linked from the navigation and kept out of search until it is placed in the model. */
export const metadata: Metadata = {
  title: "Ceiling & Lighting — Fixture Library",
  robots: { index: false, follow: false },
};

export default function LightingPage() {
  return (
    <>
      <section className="container-x pb-14 pt-32 md:pt-40">
        <SectionHeading number="V" eyebrow={lightingIntro.eyebrow} title={lightingIntro.title} intro={lightingIntro.body} />
        <Reveal className="mt-6">
          <p className="hand max-w-2xl text-lg leading-snug text-terracotta">{lightingIntro.pending}</p>
        </Reveal>
        <div className="mt-12 md:mt-16">
          <LabLoader />
        </div>
      </section>

      <section className="container-x pb-28">
        <p className="eyebrow text-burgundy">The scheme, space by space</p>
        <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
          {spaceLighting.map((s, i) => (
            <Reveal as="li" key={s.space} delay={(i % 2) * 0.06} className="border-t border-ink/15 py-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-3xl">{s.space}</h3>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-earth/55">
                  {s.kelvin[0]}–{s.kelvin[1]} K
                </span>
              </div>
              <p className="mt-2 font-serif text-lg italic leading-snug text-burgundy">{s.character}</p>
              <p className="mt-4 text-sm leading-relaxed text-earth/80">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-earth/55">Ceiling · </span>
                {s.ceiling}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-earth/80">
                {s.fixtures.map((f) => (
                  <li key={f.kind + f.use}>
                    <span className="text-ink">{f.kind}</span> <span className="text-earth/50">({f.role.toLowerCase()})</span> — {f.use}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-earth/70">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-earth/55">Control · </span>
                {s.control}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
