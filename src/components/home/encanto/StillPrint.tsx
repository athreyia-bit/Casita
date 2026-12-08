"use client";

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
  /** Accent colour for the pending-slot border */
  tint?: string;
  className?: string;
};

/**
 * A taped, instant-photo print for one film still. Shows the still (and
 * opens it in the lightbox) once `still.image` is set in
 * src/content/encanto.ts; until then shows an empty slot
 * marked "Original image pending" with what belongs there.
 */
export function StillPrint({
  still,
  aspect = "aspect-[4/5]",
  rotate = 0,
  tape = "left",
  sizes = "40vw",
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
          <StandIn slot={still.slot} tint={tint} />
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

/**
 * An empty, clearly-marked slot for an original image that has not been
 * supplied yet. Deliberately plain (no illustration, no stand-in picture)
 * so it can't be mistaken for finished artwork.
 */
export function StandIn({ slot, tint }: { slot: string; tint: string }) {
  return (
    <span className="absolute inset-0 block bg-[#efe5d6] [container-type:size]" data-pending-image={slot}>
      <span className="absolute inset-[max(4px,3cqw)] flex flex-col items-center justify-center border border-dashed px-[6cqw] text-center" style={{ borderColor: `${tint}80` }}>
        <span className="text-[clamp(6.5px,4.6cqw,10px)] font-semibold uppercase leading-tight tracking-[0.14em]" style={{ color: tint }}>
          Original image pending
        </span>
        <span className="mt-[3cqw] font-serif text-[clamp(9px,6.4cqw,16px)] italic leading-snug text-earth/75">{slot}</span>
      </span>
    </span>
  );
}
