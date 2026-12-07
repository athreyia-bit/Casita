import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nextChapter } from "@/content/site";
import { SmartImage } from "@/components/ui/SmartImage";

/** End-of-page link that carries the visitor on to the next chapter. */
export function NextChapter({ current }: { current: string }) {
  const next = nextChapter(current);
  return (
    <section className="container-x py-20 md:py-28">
      <Link href={next.href} data-cursor="open" className="group grid items-end gap-8 border-t border-ink/15 pt-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow text-earth/50">Turn the page — Chapter {next.numeral}</p>
          <p className="mt-4 font-serif text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] transition-colors duration-500 group-hover:text-burgundy">
            {next.label}
          </p>
          <p className="hand mt-3 text-2xl text-burgundy/80">{next.subtitle}</p>
          <p className="mt-3 max-w-md font-serif text-lg italic text-earth/70">{next.blurb}</p>
        </div>
        <div className="relative md:col-span-4 md:col-start-9">
          {/* the next chapter waits behind a pair of Casita doors */}
          <div className="relative mx-auto w-[70%] rounded-t-full bg-parchment px-[6%] pt-[6%] md:w-[78%]">
            <div className="arch relative aspect-[4/5] overflow-hidden bg-earth" style={{ perspective: "900px" }}>
              <SmartImage
                media={next.cover}
                sizes="(min-width: 768px) 28vw, 70vw"
                className="absolute inset-0"
                imgClassName="group-hover:scale-105"
              />
              <span className="door-leaf door-leaf-l transition-transform duration-[1200ms] ease-[var(--ease-casita)] group-hover:[transform:rotateY(76deg)] group-focus-visible:[transform:rotateY(76deg)]">
                <span className="door-ring right-[10%]" />
              </span>
              <span className="door-leaf door-leaf-r transition-transform duration-[1200ms] ease-[var(--ease-casita)] group-hover:[transform:rotateY(-76deg)] group-focus-visible:[transform:rotateY(-76deg)]">
                <span className="door-ring left-[10%]" />
              </span>
            </div>
          </div>
          <div aria-hidden className="mx-auto h-2.5 w-[76%] bg-[#c9b18f] md:w-[84%]" />
          <span className="absolute bottom-10 left-0 flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-paper transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={22} />
          </span>
        </div>
      </Link>
    </section>
  );
}
