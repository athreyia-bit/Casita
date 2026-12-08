"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Botanical } from "@/components/illustration/Botanical";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Character } from "@/content/encanto";
import { StandIn } from "./StillPrint";

const tilt = [-2.2, 1.6, -1.2, 2, -1.8, 1.2];

/**
 * "One family, different burdens" — six taped portraits. Hover, focus or
 * tap a portrait and a note slides up over it with that character's
 * burden and what it represents. On phones the cards scroll sideways.
 */
export function CharacterCards({ list }: { list: Character[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-8 pt-4 md:mx-0 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-20 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
      {list.map((c, i) => {
        const open = openId === c.id;
        const noteId = `burden-${c.id}`;
        const shown = open
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100";
        return (
          <li
            key={c.id}
            className={`w-[80vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none ${i % 3 === 1 ? "lg:mt-16" : ""}`}
          >
            <Reveal delay={(i % 3) * 0.08}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={noteId}
                onClick={() => setOpenId(open ? null : c.id)}
                className="group block w-full text-left"
              >
                <span className="print relative block transition-transform duration-500 group-hover:-translate-y-1" style={{ rotate: `${tilt[i % tilt.length]}deg` }}>
                  <span aria-hidden className={`tape z-10 -top-3 ${i % 2 ? "right-8 rotate-6" : "left-8 -rotate-6"}`} />
                  <span className="relative block aspect-[3/4] overflow-hidden xl:aspect-[4/5]">
                    {c.portrait.image ? (
                      <SmartImage
                        media={c.portrait.image}
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 80vw"
                        className="absolute inset-0"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <StandIn slot={c.portrait.slot} tint={c.color}>
                        <PortraitArt name={c.name} color={c.color} seed={i} />
                      </StandIn>
                    )}

                    {/* the note that slides up over the portrait */}
                    <span
                      id={noteId}
                      className={`paper-sheet no-scrollbar absolute inset-x-0 bottom-0 top-0 flex flex-col overflow-y-auto p-4 xl:top-[18%] xl:p-5 text-left transition-[opacity,transform] duration-500 ease-[var(--ease-casita)] ${shown}`}
                    >
                      <span className="eyebrow" style={{ color: c.color }}>
                        {c.name}
                      </span>
                      <span className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink/85 lg:mt-2 lg:text-[12px] xl:mt-3 xl:text-[13px]">
                        {c.body.map((p) => (
                          <span key={p} className="block">
                            {p}
                          </span>
                        ))}
                      </span>
                      <span className="mt-auto block pt-4">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-earth/55">Represents</span>
                        <span className="hand mt-1 block text-[1.2rem] leading-snug text-burgundy lg:text-[1.05rem] xl:text-[1.2rem]">{c.represents}</span>
                      </span>
                    </span>
                  </span>
                  <span className="hand absolute inset-x-3 bottom-1.5 truncate text-center text-lg text-earth/80">{c.name}</span>
                </span>

                <span className="mt-7 flex items-baseline gap-3">
                  <span className="font-serif text-sm italic text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-2xl leading-none md:text-3xl">{c.name}</span>
                </span>
                <span className="mt-2 block font-serif text-lg italic leading-snug" style={{ color: c.color }}>
                  {c.title}
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-earth/55 transition-colors group-hover:text-burgundy">
                  <Plus size={12} className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
                  {open ? "Close" : "Read the story"}
                </span>
              </button>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

/** Stand-in until a portrait is added: an arched window in the character's colour. */
function PortraitArt({ name, color, seed }: { name: string; color: string; seed: number }) {
  return (
    <span className="relative mb-[12%] block w-[58%]">
      <span className="arch relative block aspect-[3/4] border-[6px] shadow-[0_18px_30px_-22px_rgba(43,27,24,0.6)]" style={{ borderColor: color, backgroundColor: `${color}26` }}>
        <span className="absolute inset-0 flex items-center justify-center font-serif text-[clamp(3rem,7vw,5rem)] italic leading-none" style={{ color }}>
          {name.charAt(0)}
        </span>
      </span>
      <Botanical kind={seed % 2 ? "sprig" : "bougainvillea"} seed={seed + 2} flip={seed % 2 === 0} className="absolute -right-8 -top-6 w-20" />
    </span>
  );
}
