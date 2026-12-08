"use client";

import { Figure } from "@/components/gallery/Figure";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import type { CharacterSpace } from "@/content/concept";
import { InfluenceMark } from "./SpaceArt";

/**
 * The five character-inspired spaces. Each is built around one large
 * rendered image of its design (`render` in concept.ts), with the space's
 * name, function, inspiration and description below. A space whose render
 * has not been supplied yet is shown as text only, with no empty frame.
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

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {spaces.map((s) => (
            <SpaceStory key={s.id} space={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpaceStory({ space: s }: { space: CharacterSpace }) {
  return (
    <article id={`space-${s.id}`} className="scroll-mt-28 border-t pt-12 md:pt-16" style={{ borderColor: `${s.color}40` }} aria-labelledby={`space-${s.id}-name`}>
      {/* the render: the main visual for the space, once supplied */}
      {s.render && (
        // Full width, but never taller than ~80% of the screen (keeps squarer renders in view)
        <div
          className="mx-auto mb-12 md:mb-16"
          style={s.render.width && s.render.height ? { maxWidth: `calc(80svh * ${s.render.width / s.render.height})` } : undefined}
        >
          <Figure
            media={s.render}
            aspect={s.render.frame ?? "aspect-[16/9]"}
            sizes="(min-width: 1280px) 1200px, 100vw"
            label={`${s.number} · ${s.function}`}
            from="left"
          />
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        {/* ── name, function, inspiration ── */}
        <div className="lg:col-span-5">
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
        </div>

        {/* ── the description ── */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <Reveal delay={0.12} className="space-y-4">
            {s.body.map((p) => (
              <p key={p} className="leading-relaxed text-earth/85 md:text-[1.05rem]">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <p className="hand mt-6 text-2xl leading-snug" style={{ color: s.color }}>
              {s.note}
            </p>
          </Reveal>
        </div>
      </div>

      {/* The Dune: three character influences, shown separately */}
      {s.influences && (
        <div className="mt-16 md:mt-20">
          <Reveal>
            <p className="eyebrow text-center text-burgundy">Three inspirations, one sensory room</p>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
            {s.influences.map((f, i) => (
              <Reveal as="li" key={f.character} delay={i * 0.1}>
                <div
                  tabIndex={0}
                  className="group paper-plain relative h-full rounded-sm p-6 pt-8 shadow-[0_24px_40px_-30px_rgba(43,27,24,0.5)] outline-none transition-transform duration-500 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-burgundy/50"
                >
                  <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden />
                  <div className="flex items-center gap-4">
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
