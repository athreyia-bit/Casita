"use client";

import type { ReactNode } from "react";
import { useLightbox } from "@/components/gallery/Lightbox";
import { SmartImage } from "@/components/ui/SmartImage";
import type { FilmStill } from "@/content/encanto";

type Props = {
  still: FilmStill;
  /** Tailwind aspect class for the photo */
  aspect?: string;
  rotate?: number;
  tape?: "left" | "right" | false;
  sizes?: string;
  /** Illustration shown until the film still is added */
  art?: ReactNode;
  /** Accent colour for the stand-in wash */
  tint?: string;
  className?: string;
};

/**
 * A taped, instant-photo print for one film still. Shows the still (and
 * opens it in the lightbox) once `still.image` is set in
 * src/content/encanto.ts; until then shows an illustrated stand-in
 * labelled with what belongs there.
 */
export function StillPrint({
  still,
  aspect = "aspect-[4/5]",
  rotate = 0,
  tape = "left",
  sizes = "40vw",
  art,
  tint = "#C47750",
  className = "",
}: Props) {
  const { open } = useLightbox();
  const image = still.image;

  const inner = (
    <>
      {tape && (
        <span aria-hidden className={`tape z-10 -top-3 ${tape === "left" ? "left-8 -rotate-6" : "right-8 rotate-6"}`} />
      )}
      <span className={`relative block overflow-hidden ${aspect}`}>
        {image ? (
          <SmartImage media={image} sizes={sizes} className="absolute inset-0" />
        ) : (
          <StandIn slot={still.slot} tint={tint}>
            {art}
          </StandIn>
        )}
      </span>
      <span className="hand absolute inset-x-3 bottom-1.5 truncate text-center text-base text-earth/75">{still.note}</span>
    </>
  );

  return (
    <div className={className} style={{ rotate: `${rotate}deg` }}>
      {image ? (
        <button
          type="button"
          onClick={() => open([image])}
          className="print relative block w-full cursor-zoom-in text-left"
          aria-label={`Enlarge: ${image.alt}`}
        >
          {inner}
        </button>
      ) : (
        <div className="print relative">{inner}</div>
      )}
    </div>
  );
}

/** Soft painted wash with an illustration, labelled with the still that belongs here. */
export function StandIn({ slot, tint, children }: { slot: string; tint: string; children?: ReactNode }) {
  return (
    <span
      className="absolute inset-0 block"
      style={{
        background: `radial-gradient(circle at 28% 22%, ${tint}38, transparent 58%), radial-gradient(circle at 80% 90%, ${tint}24, transparent 50%), linear-gradient(165deg, #f1e5d2, #e2cdb0)`,
      }}
    >
      {children && <span className="absolute inset-0 flex items-end justify-center">{children}</span>}
      <span className="absolute left-2.5 top-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-paper/90 px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-burgundy shadow-sm">
        {slot}
      </span>
    </span>
  );
}
