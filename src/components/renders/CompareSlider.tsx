"use client";

import { MoveHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import type { Media } from "@/content/types";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Drag the handle (or use arrow keys) to compare a 3D-model view with
 * the final render from the same camera.
 */
export function CompareSlider({ before, after, beforeLabel = "3D model", afterLabel = "Render" }: { before: Media; after: Media; beforeLabel?: string; afterLabel?: string }) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // While the "model" image is a stand-in, show it as a desaturated clay view
  const clay = before.src === after.src ? "grayscale contrast-[1.1] brightness-[1.08] sepia-[0.15]" : "";

  const setFrom = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] cursor-ew-resize touch-none select-none overflow-hidden md:aspect-[16/9]"
      onPointerDown={(e) => {
        dragging.current = true;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setFrom(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && setFrom(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
    >
      <SmartImage media={after} sizes="100vw" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <SmartImage media={before} sizes="100vw" imgClassName={clay} />
      </div>
      <span className="eyebrow absolute left-4 top-4 bg-paper/85 px-3 py-1.5 text-ink backdrop-blur">{beforeLabel}</span>
      <span className="eyebrow absolute right-4 top-4 bg-ink/70 px-3 py-1.5 text-paper backdrop-blur">{afterLabel}</span>
      <div className="absolute inset-y-0 w-px bg-paper" style={{ left: `${pos}%` }}>
        <button
          role="slider"
          aria-label="Compare model and render"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
          }}
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink shadow-lg"
        >
          <MoveHorizontal size={20} />
        </button>
      </div>
    </div>
  );
}
