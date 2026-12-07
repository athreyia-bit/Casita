"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/**
 * OPTIONAL AMBIENT SOUND
 *
 * A soft courtyard breeze with occasional birdsong, plus a wooden door
 * creak when the Casita's doors are opened. Everything is synthesised in
 * the browser with the Web Audio API (no audio files to load).
 *
 * Rules: sound is OFF by default, never autoplays, and only starts when
 * the visitor presses the sound toggle. The choice is not remembered, so
 * every visit starts silent.
 */

type Ctx = { enabled: boolean; toggle: () => void; playDoor: () => void };
const SoundContext = createContext<Ctx>({ enabled: false, toggle: () => {}, playDoor: () => {} });
export const useAmbientSound = () => useContext(SoundContext);

type Engine = { ctx: AudioContext; master: GainNode; stop: () => void };

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    // brown-ish noise: softer than white noise, like moving air
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  return buf;
}

function chirp(ctx: AudioContext, out: AudioNode) {
  const t = ctx.currentTime;
  const notes = 2 + Math.floor(Math.random() * 4);
  const base = 2600 + Math.random() * 1600;
  for (let n = 0; n < notes; n++) {
    const start = t + n * (0.09 + Math.random() * 0.06);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(base * (0.9 + Math.random() * 0.2), start);
    osc.frequency.exponentialRampToValueAtTime(base * (1.25 + Math.random() * 0.3), start + 0.06);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(0.05, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.09);
    osc.connect(g).connect(out);
    osc.start(start);
    osc.stop(start + 0.1);
  }
}

function startEngine(): Engine {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 2.5);
  master.connect(ctx.destination);

  // breeze
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx, 6);
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 520;
  const breeze = ctx.createGain();
  breeze.gain.value = 0.16;
  // slow swell of the wind
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = 0.07;
  lfo.connect(lfoGain).connect(breeze.gain);
  src.connect(lp).connect(breeze).connect(master);
  src.start();
  lfo.start();

  // birdsong at irregular intervals
  let timer: ReturnType<typeof setTimeout>;
  const schedule = () => {
    timer = setTimeout(() => {
      chirp(ctx, master);
      schedule();
    }, 2500 + Math.random() * 6000);
  };
  schedule();

  return {
    ctx,
    master,
    stop: () => {
      clearTimeout(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      setTimeout(() => ctx.close(), 700);
    },
  };
}

function creak(e: Engine) {
  const { ctx, master } = e;
  const t = ctx.currentTime + 0.05;
  // the hinge: a slow, wavering saw tone through a narrow band-pass
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(70, t);
  osc.frequency.linearRampToValueAtTime(118, t + 0.6);
  osc.frequency.linearRampToValueAtTime(84, t + 1.3);
  const wobble = ctx.createOscillator();
  const wobbleGain = ctx.createGain();
  wobble.frequency.value = 9;
  wobbleGain.gain.value = 14;
  wobble.connect(wobbleGain).connect(osc.frequency);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 900;
  bp.Q.value = 7;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.16, t + 0.15);
  g.gain.linearRampToValueAtTime(0.1, t + 0.9);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
  osc.connect(bp).connect(g).connect(master);
  osc.start(t);
  wobble.start(t);
  osc.stop(t + 1.6);
  wobble.stop(t + 1.6);
}

export function AmbientSoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const engine = useRef<Engine | null>(null);

  const toggle = useCallback(() => {
    if (engine.current) {
      engine.current.stop();
      engine.current = null;
      setEnabled(false);
    } else {
      try {
        engine.current = startEngine();
        setEnabled(true);
      } catch {
        setEnabled(false);
      }
    }
  }, []);

  const playDoor = useCallback(() => {
    if (engine.current) creak(engine.current);
  }, []);

  // Pause when the tab is hidden; stop entirely on unmount
  useEffect(() => {
    const onVis = () => {
      const c = engine.current?.ctx;
      if (!c) return;
      if (document.hidden) c.suspend();
      else c.resume();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      engine.current?.stop();
    };
  }, []);

  const value = useMemo(() => ({ enabled, toggle, playDoor }), [enabled, toggle, playDoor]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

/** The on/off control: a small bird-and-wave glyph with a label for screen readers */
export function SoundToggle({ className = "" }: { className?: string }) {
  const { enabled, toggle } = useAmbientSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn ambient sound off" : "Turn ambient sound on (birdsong and breeze)"}
      title={enabled ? "Sound on" : "Sound off"}
      className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-ink/5 ${className}`}
    >
      <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`w-[2px] rounded-full bg-current ${enabled ? "sound-bar" : ""}`}
            style={{ height: enabled ? undefined : 3, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
    </button>
  );
}
