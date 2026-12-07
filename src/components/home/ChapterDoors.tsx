import Link from "next/link";
import { visibleNav } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { Botanical } from "@/components/illustration/Botanical";

/**
 * "Explore the Project" — every chapter is one of the Casita's carved
 * timber doors, set in an arched plaster surround. The doors stand open
 * onto the room behind, and swing wider on hover or focus.
 */
export function ChapterDoors() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-5">
      {visibleNav.map((c, i) => (
        <Reveal key={c.href} delay={i * 0.08} className={`relative ${i % 2 ? "lg:mt-20" : ""}`}>
          <Link href={c.anchor ?? c.href} className="group block" data-cursor="open" aria-label={`Chapter ${c.numeral}: ${c.label} — ${c.subtitle}`}>
            {/* plaster surround */}
            <div className="relative rounded-t-full bg-parchment px-[8%] pt-[8%] shadow-[0_30px_40px_-30px_rgba(43,27,24,0.55)]">
              <div className="arch relative aspect-[3/5] overflow-hidden bg-earth" style={{ perspective: "900px" }}>
                <SmartImage
                  media={c.doorImage ?? c.cover}
                  sizes="(min-width: 1024px) 18vw, 45vw"
                  className="absolute inset-0"
                  imgClassName="scale-105 group-hover:scale-100"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#f2c27d]/25 to-transparent" />
                {/* carved timber leaves */}
                <span className="door-leaf door-leaf-l transition-transform duration-[1200ms] ease-[var(--ease-casita)] [transform:rotateY(84deg)] group-hover:[transform:rotateY(89deg)] group-focus-visible:[transform:rotateY(89deg)]">
                  <span className="door-ring right-[10%]" />
                </span>
                <span className="door-leaf door-leaf-r transition-transform duration-[1200ms] ease-[var(--ease-casita)] [transform:rotateY(-84deg)] group-hover:[transform:rotateY(-89deg)] group-focus-visible:[transform:rotateY(-89deg)]">
                  <span className="door-ring left-[10%]" />
                </span>
                {/* painted tile with the chapter numeral */}
                <span className="pointer-events-none absolute left-1/2 top-[22%] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-sm border border-candle/60 bg-cream font-serif text-lg italic text-burgundy shadow transition-opacity duration-500 group-hover:opacity-0 md:h-14 md:w-14 md:text-xl">
                  {c.numeral}
                </span>
              </div>
            </div>
            {/* threshold */}
            <div aria-hidden className="mx-[-3%] h-2.5 bg-[#c9b18f]" />
            <p className="mt-5 font-serif text-sm italic text-burgundy">Chapter {c.numeral}</p>
            <p className="mt-1 font-serif text-2xl leading-tight transition-colors group-hover:text-burgundy md:text-[1.7rem]">{c.label}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-earth/55">{c.subtitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-earth/70">{c.blurb}</p>
          </Link>
          {i % 2 === 0 && (
            <Botanical kind="bougainvillea" flip={i % 4 === 0} seed={i + 4} className={`absolute -top-8 w-24 ${i % 4 === 0 ? "-right-6" : "-left-6"}`} />
          )}
        </Reveal>
      ))}
    </div>
  );
}
