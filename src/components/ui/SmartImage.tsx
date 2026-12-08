"use client";

import Image from "next/image";
import { useState } from "react";
import type { Media } from "@/content/types";

type Props = {
  media: Media;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** "cover" for photos, "contain" for drawings */
  fit?: "cover" | "contain";
};

/**
 * next/image wrapper: always `fill`s its parent, fades in on load, and
 * falls back to a labelled plate if the file is missing — so a broken
 * path shows exactly which image needs replacing.
 */
export function SmartImage({ media, sizes = "100vw", className = "absolute inset-0", imgClassName = "", preload, fit = "cover" }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const isSvg = media.src.endsWith(".svg");

  return (
    // Positioning comes from className (defaults to filling the parent)
    <div className={`overflow-hidden bg-sand ${className}`}>
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-sand p-4 text-center text-earth/70">
          <span className="eyebrow text-clay">Image missing</span>
          <span className="serif-italic text-lg">{media.alt}</span>
          <code className="text-[10px] break-all opacity-60">{media.src}</code>
        </div>
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={75}
          unoptimized={isSvg}
          // Images can finish loading before hydration attaches onLoad
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0) setLoaded(true);
          }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`transition-[opacity,transform,filter] duration-[1200ms] ease-[var(--ease-casita)] ${
            fit === "contain" ? "object-contain" : "object-cover"
          } ${loaded ? "opacity-100" : "opacity-0"} ${media.position ?? ""} ${imgClassName}`}
        />
      )}
    </div>
  );
}
