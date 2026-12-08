"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/** Every fixture belongs to one layer, and each layer can be shown or hidden. */
export type LightLayer = "ambient" | "decorative" | "task" | "accent" | "path" | "outdoor";

export const layerLabels: Record<LightLayer, string> = {
  ambient: "Ceiling lights",
  decorative: "Decorative",
  task: "Task",
  accent: "Accent",
  path: "Pathway",
  outdoor: "Garden & outdoor",
};

export type LightingState = {
  /** Master switch for every artificial light */
  power: boolean;
  time: "day" | "night";
  /** Warm ambient mode: everything shifts to candle-warm light, task light softens */
  warm: boolean;
  /** 0–1, applied to dimmable fixtures (the whole of The Dune is dimmable) */
  dimmer: number;
  /** Show or hide each layer's fixtures and their light */
  layers: Record<LightLayer, boolean>;
  /** Show or hide the ceilings; fixtures stay visible either way */
  ceilings: boolean;
  labels: boolean;
};

export const initialLighting: LightingState = {
  power: true,
  time: "night",
  warm: false,
  dimmer: 1,
  layers: { ambient: true, decorative: true, task: true, accent: true, path: true, outdoor: true },
  ceilings: true,
  labels: true,
};

type Ctx = [LightingState, (patch: Partial<LightingState>) => void];
const LightingContext = createContext<Ctx | null>(null);

export function LightingProvider({ children, initial = initialLighting }: { children: ReactNode; initial?: LightingState }) {
  // Labels start off on phones, where they would crowd the small view.
  const [state, setState] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches ? { ...initial, labels: false } : initial,
  );
  const value = useMemo<Ctx>(() => [state, (patch) => setState((s) => ({ ...s, ...patch }))], [state]);
  return <LightingContext.Provider value={value}>{children}</LightingContext.Provider>;
}

export function useLighting(): Ctx {
  const ctx = useContext(LightingContext);
  if (!ctx) throw new Error("useLighting must be used inside <LightingProvider>");
  return ctx;
}

/**
 * How strongly each layer runs in each mode (1 = its full design output).
 * By day, daylight leads: decorative pieces glow softly, task light stays
 * useful, path and garden lights are off. Warm ambient mode lifts the soft
 * layers and turns task and accent light down.
 */
const dayLevel: Record<LightLayer, number> = { ambient: 0.12, decorative: 0.35, task: 0.75, accent: 0.25, path: 0, outdoor: 0 };
const warmLevel: Record<LightLayer, number> = { ambient: 1.15, decorative: 1.1, task: 0.55, accent: 0.6, path: 1, outdoor: 1 };

/** The warmest colour temperature warm ambient mode allows, in kelvin */
export const WARM_MODE_KELVIN = 2300;

export type FixtureOutput = {
  /** The fixture is drawn */
  visible: boolean;
  /** 0–1+ multiplier for the fixture's light and glow */
  level: number;
  kelvin: number;
};

/** The output of one fixture under the current state. */
export function fixtureOutput(s: LightingState, layer: LightLayer, kelvin: number, dimmable: boolean): FixtureOutput {
  const visible = s.layers[layer];
  if (!visible || !s.power) return { visible, level: 0, kelvin };
  let level = s.time === "day" ? dayLevel[layer] : 1;
  if (s.warm) level *= warmLevel[layer];
  if (dimmable) level *= s.dimmer;
  return { visible, level, kelvin: s.warm ? Math.min(kelvin, WARM_MODE_KELVIN) : kelvin };
}
