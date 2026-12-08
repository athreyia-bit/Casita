"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import type { Swatch } from "@/content/types";

const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 150;
};

/** Colour palette as tall strips that widen on hover; click copies the hex. */
export function Palette({ swatches }: { swatches: Swatch[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (hex: string) => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(hex);
      ok = true;
    } catch {
      // Fallback for browsers that block the async clipboard API
      const t = document.createElement("textarea");
      t.value = hex;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      t.remove();
    }
    if (ok) {
      setCopied(hex);
      setTimeout(() => setCopied(null), 1600);
    }
  };

  return (
    <div className="flex h-[70vh] min-h-[420px] flex-col gap-1 md:h-[520px] md:flex-row">
      {swatches.map((s) => {
        const dark = isDark(s.hex);
        return (
          <button
            key={s.hex}
            onClick={() => copy(s.hex)}
            className={`group relative flex flex-1 flex-col justify-between overflow-hidden p-4 text-left transition-[flex-grow,box-shadow] duration-700 ease-[var(--ease-casita)] hover:z-10 hover:flex-[2.6] hover:shadow-[0_20px_40px_-20px_rgba(43,27,24,0.6)] focus-visible:flex-[2.6] md:p-5 ${
              dark ? "text-paper" : "text-ink"
            }`}
            style={{ backgroundColor: s.hex }}
            aria-label={`${s.name} ${s.hex} — copy`}
          >
            <span className="eyebrow opacity-80">{s.hex}</span>
            <span>
              <span className="block font-serif text-xl leading-tight [overflow-wrap:anywhere] md:text-lg xl:text-2xl">{s.name}</span>
              <span className="mt-1 block max-h-0 overflow-hidden text-xs opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-80 group-focus-visible:max-h-16 group-focus-visible:opacity-80">
                {s.role}
              </span>
              <span
                aria-live="polite"
                className={`mt-3 flex items-center gap-1.5 text-[11px] transition-opacity ${copied === s.hex ? "opacity-100" : "opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70"}`}
              >
                {copied === s.hex ? <Check size={12} /> : <Copy size={12} />} {copied === s.hex ? `Copied ${s.hex}` : "Copy hex"}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** How the palette is applied across the five spaces. */
export function PaletteApplications({
  swatches,
  applications,
  continuity,
}: {
  swatches: Swatch[];
  applications: { space: string; colors: string[]; notes: string[] }[];
  continuity: string;
}) {
  const hexOf = (name: string) => swatches.find((s) => s.name === name)?.hex ?? "#000";
  return (
    <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <p className="eyebrow text-burgundy">Colour across the spaces</p>
        <p className="mt-4 leading-relaxed text-earth/80">{continuity}</p>
      </div>
      <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
        {applications.map((a) => (
          <li key={a.space} className="flex items-center justify-between gap-4 border-b border-ink/12 py-4">
            <span className="font-serif text-xl">{a.space}</span>
            <span className="flex flex-wrap items-center justify-end gap-1.5">
              {a.colors.map((c) => (
                <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper/70 py-1 pl-1 pr-2.5 text-[11px] text-earth/80">
                  <span className="h-4 w-4 rounded-full border border-ink/10" style={{ backgroundColor: hexOf(c) }} />
                  {c}
                </span>
              ))}
              {a.notes.map((n) => (
                <span key={n} className="hand text-[1.05rem] leading-none text-earth/70">
                  {n}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
