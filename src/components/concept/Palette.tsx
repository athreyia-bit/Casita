"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import type { Swatch } from "@/content/types";
import { Rich } from "@/components/ui/Rich";

const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
};

/** Colour palette as tall strips that widen on hover; click copies the hex. */
export function Palette({ swatches }: { swatches: Swatch[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1400);
    } catch {}
  };

  return (
    <div className="flex h-[70vh] min-h-[420px] flex-col gap-1 md:h-[520px] md:flex-row">
      {swatches.map((s) => {
        const dark = isDark(s.hex);
        return (
          <button
            key={s.hex}
            onClick={() => copy(s.hex)}
            className={`group relative flex flex-1 flex-col justify-between overflow-hidden p-4 text-left transition-[flex-grow] duration-700 ease-[var(--ease-casita)] hover:flex-[2.6] focus-visible:flex-[2.6] md:p-5 ${
              dark ? "text-paper" : "text-ink"
            }`}
            style={{ backgroundColor: s.hex }}
            aria-label={`${s.name} ${s.hex} — copy`}
          >
            <span className="eyebrow opacity-70">{s.hex}</span>
            <span>
              <span className="block font-serif text-xl leading-tight [overflow-wrap:anywhere] md:text-lg xl:text-2xl">{s.name}</span>
              <span className="mt-1 block max-h-0 overflow-hidden text-xs opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-80 group-focus-visible:max-h-16 group-focus-visible:opacity-80">
                <Rich text={s.role} />
              </span>
              <span className="mt-3 flex items-center gap-1.5 text-[11px] opacity-0 transition-opacity group-hover:opacity-70">
                {copied === s.hex ? <Check size={12} /> : <Copy size={12} />} {copied === s.hex ? "Copied" : "Copy hex"}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
