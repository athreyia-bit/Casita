import Link from "next/link";
import { project, visibleNav } from "@/content/site";
import { Rich } from "@/components/ui/Rich";
import { LogoMark } from "./Logo";
import { CasitaHouse } from "@/components/illustration/CasitaHouse";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x grid gap-12 pb-10 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-5">
          <LogoMark className="h-12 w-10 text-paper" />
          <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-paper/90 md:text-3xl">
            {project.tagline}
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="eyebrow mb-5 text-paper/40">Chapters</p>
          <ul className="space-y-2.5">
            {visibleNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group inline-flex items-baseline gap-3 text-paper/80 transition hover:text-candle">
                  <span className="font-serif text-xs italic text-paper/35">{n.number}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-5 text-sm text-paper/70 md:col-span-3">
          <p className="eyebrow text-paper/40">Project</p>
          <dl className="space-y-3">
            {[
              ["Designer", project.designer],
              ["Institution", project.institution],
              ["Guide", project.guide],
              ["Year", project.year],
              ["Contact", project.email],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4">
                <dt className="w-24 shrink-0 text-paper/40">{k}</dt>
                <dd className="[&_.tbc]:text-rose">
                  <Rich text={v} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="relative">
        <div aria-hidden className="pointer-events-none select-none px-2 font-serif text-[23vw] leading-[0.78] tracking-[0.04em] text-paper/[0.06]">
          CASITA
        </div>
        {/* the house at dusk, lights on, sitting on the wordmark */}
        <div aria-hidden className="pointer-events-none absolute bottom-[4%] right-[5%] w-[44vw] max-w-[360px] md:w-[26vw]">
          <CasitaHouse foreground={false} butterflies={false} />
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-paper/10 py-6 text-xs text-paper/40 md:flex-row">
        <span>Academic interior design project. Concept inspired by Disney&apos;s Encanto; not affiliated.</span>
        <span>Placeholder photography via Unsplash — to be replaced with project imagery.</span>
      </div>
    </footer>
  );
}
