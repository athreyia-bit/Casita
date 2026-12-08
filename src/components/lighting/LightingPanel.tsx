"use client";

import { Lightbulb, LightbulbOff, Moon, Sun } from "lucide-react";
import { layerLabels, useLighting, type LightLayer } from "./state";

function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-1.5 text-[13px]">
      <span>
        {label}
        {hint && <span className="block text-[11px] text-earth/55">{hint}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => onChange(!on)}
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${on ? "bg-burgundy" : "bg-ink/20"}`}
      >
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-paper shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </button>
    </label>
  );
}

/** The lighting controls: power, day/night, warm ambient, dimmer and per-layer visibility. */
export function LightingPanel({ className = "" }: { className?: string }) {
  const [s, set] = useLighting();
  const setLayer = (l: LightLayer, v: boolean) => set({ layers: { ...s.layers, [l]: v } });

  return (
    <div className={`paper-plain rounded-sm p-5 text-ink ${className}`}>
      <p className="eyebrow text-burgundy">Lighting</p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => set({ power: !s.power })}
          aria-pressed={s.power}
          className={`col-span-2 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm transition-colors ${s.power ? "bg-burgundy text-paper" : "bg-ink/10 text-ink"}`}
        >
          {s.power ? <Lightbulb size={16} /> : <LightbulbOff size={16} />}
          {s.power ? "Lights on" : "Lights off"}
        </button>
        {(["day", "night"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => set({ time: t })}
            aria-pressed={s.time === t}
            className={`flex items-center justify-center gap-2 rounded-full border py-2 text-[13px] transition-colors ${s.time === t ? "border-burgundy bg-burgundy/10 text-burgundy" : "border-ink/15 text-earth/75 hover:border-ink/30"}`}
          >
            {t === "day" ? <Sun size={14} /> : <Moon size={14} />}
            {t === "day" ? "Day" : "Night"}
          </button>
        ))}
      </div>

      <div className="mt-4 border-t border-ink/10 pt-3">
        <Toggle on={s.warm} onChange={(v) => set({ warm: v })} label="Warm ambient" hint="Candle-warm light, softer task light" />
        <label className="block py-1.5 text-[13px]">
          <span className="flex justify-between">
            Dimmer <span className="text-earth/60">{Math.round(s.dimmer * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(s.dimmer * 100)}
            onChange={(e) => set({ dimmer: Number(e.target.value) / 100 })}
            className="mt-2 w-full accent-burgundy"
            aria-label="Dimmer for dimmable lights"
          />
        </label>
      </div>

      <div className="mt-2 border-t border-ink/10 pt-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-earth/55">Show</p>
        {(Object.keys(layerLabels) as LightLayer[]).map((l) => (
          <Toggle key={l} on={s.layers[l]} onChange={(v) => setLayer(l, v)} label={layerLabels[l]} />
        ))}
        <Toggle on={s.ceilings} onChange={(v) => set({ ceilings: v })} label="Ceilings" hint="Fixtures stay visible when hidden" />
        <Toggle on={s.labels} onChange={(v) => set({ labels: v })} label="Labels" />
      </div>
    </div>
  );
}
