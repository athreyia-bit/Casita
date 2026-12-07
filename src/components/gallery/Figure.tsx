"use client";

import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import type { Media } from "@/content/types";
import { useLightbox } from "./Lightbox";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

type Props = {
  media: Media;
  /** Tailwind aspect class, e.g. "aspect-[4/5]" */
  aspect?: string;
  sizes?: string;
  /** Group this figure belongs to — enables prev/next in the lightbox */
  group?: Media[];
  index?: number;
  label?: string;
  shape?: "rect" | "arch";
  fit?: "cover" | "contain";
  className?: string;
  caption?: boolean;
  preload?: boolean;
  /** Direction the clip reveal opens from */
  from?: "bottom" | "left" | "right";
};

const clips = {
  bottom: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  left: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  right: ["inset(0% 0% 0% 100%)", "inset(0% 0% 0% 0%)"],
};

/**
 * The site's standard image: a clip-path reveal on scroll, a slow zoom
 * on hover, an editorial caption, and click-to-enlarge.
 */
export function Figure({
  media,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  group,
  index = 0,
  label,
  shape = "rect",
  fit = "cover",
  className = "",
  caption = true,
  preload,
  from = "bottom",
}: Props) {
  const { open } = useLightbox();
  const items = group ?? [media];
  const i = group ? index : 0;

  return (
    // The in-view trigger sits on the unclipped <figure>: a fully clipped
    // element never registers as intersecting.
    <motion.figure className={`group ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true, margin: "-8% 0px" }}>
      <motion.button
        type="button"
        onClick={() => open(items, i)}
        aria-label={`Enlarge: ${media.alt}`}
        className={`relative block w-full cursor-zoom-in overflow-hidden ${aspect} ${shape === "arch" ? "arch" : ""}`}
        variants={{ hidden: { clipPath: clips[from][0] }, shown: { clipPath: clips[from][1] } }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <SmartImage
          media={media}
          sizes={sizes}
          fit={fit}
          preload={preload}
          className={`absolute inset-0 ${fit === "contain" ? "bg-paper" : ""}`}
          imgClassName="group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper/85 text-ink opacity-0 backdrop-blur transition duration-500 group-hover:opacity-100">
          <Expand size={15} />
        </span>
      </motion.button>
      {caption && (media.caption || label) && (
        <figcaption className="mt-3 flex items-baseline gap-3 text-[13px] text-earth/70">
          {label && <span className="eyebrow shrink-0 text-burgundy">{label}</span>}
          {media.caption && (
            <span className="font-serif italic">
              <Rich text={media.caption} />
            </span>
          )}
        </figcaption>
      )}
    </motion.figure>
  );
}
