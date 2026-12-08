"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, Object3D, type MeshStandardMaterial, type PointLight, type RectAreaLight, type SpotLight } from "three";
import { kelvinToColor } from "./color";
import { fixtureOutput, useLighting, type LightLayer } from "./state";

/** What every fixture is told about its own output */
export type Output = { visible: boolean; level: number; kelvin: number; color: Color };

/** The current output of a fixture on `layer`, recomputed when the lighting state changes. */
export function useOutput(layer: LightLayer, kelvin: number, dimmable = true): Output {
  const [state] = useLighting();
  const o = fixtureOutput(state, layer, kelvin, dimmable);
  const color = useMemo(() => kelvinToColor(o.kelvin), [o.kelvin]);
  return { ...o, color };
}

/** Eases a value toward its target each frame, so lights fade rather than snap. */
function ease(current: number, target: number, delta: number, rate = 6) {
  return current + (target - current) * Math.min(1, delta * rate);
}

type LightProps = {
  out: Output;
  /** Candela at full output */
  candela: number;
  position?: [number, number, number];
  castShadow?: boolean;
  /** Metres; 0 = physical inverse-square falloff with no cut-off */
  distance?: number;
};

/** A physically based point light (inverse-square falloff) that fades with the fixture's output. */
export function FixturePoint({ out, candela, position = [0, 0, 0], castShadow = false, distance = 0 }: LightProps) {
  const ref = useRef<PointLight>(null);
  useFrame((_, d) => {
    const l = ref.current;
    if (!l) return;
    l.intensity = ease(l.intensity, candela * out.level, d);
    l.color.lerp(out.color, Math.min(1, d * 6));
  });
  return (
    <pointLight
      ref={ref}
      position={position}
      intensity={0}
      decay={2}
      distance={distance}
      castShadow={castShadow}
      shadow-mapSize={[512, 512]}
      shadow-bias={-0.002}
      shadow-radius={4}
    />
  );
}

/** A physically based spot light aimed at a point relative to the fixture. */
export function FixtureSpot({
  out,
  candela,
  position = [0, 0, 0],
  target = [0, -1, 0],
  angle = 0.6,
  penumbra = 0.6,
  castShadow = false,
  distance = 0,
}: LightProps & { target?: [number, number, number]; angle?: number; penumbra?: number }) {
  const ref = useRef<SpotLight>(null);
  const aim = useMemo(() => new Object3D(), []);
  useEffect(() => {
    aim.position.set(...target);
    if (ref.current) ref.current.target = aim;
  }, [aim, target]);
  useFrame((_, d) => {
    const l = ref.current;
    if (!l) return;
    l.intensity = ease(l.intensity, candela * out.level, d);
    l.color.lerp(out.color, Math.min(1, d * 6));
  });
  return (
    <>
      <primitive object={aim} />
      <spotLight
        ref={ref}
        position={position}
        intensity={0}
        angle={angle}
        penumbra={penumbra}
        decay={2}
        distance={distance}
        castShadow={castShadow}
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.0015}
      />
    </>
  );
}

/** A rectangular area light (soft, broad, no shadows) — for coves and linear task lights. */
export function FixtureRect({
  out,
  nits,
  width,
  height,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  out: Output;
  /** Luminance at full output, cd/m² */
  nits: number;
  width: number;
  height: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const ref = useRef<RectAreaLight>(null);
  useFrame((_, d) => {
    const l = ref.current;
    if (!l) return;
    l.intensity = ease(l.intensity, nits * out.level, d);
    l.color.lerp(out.color, Math.min(1, d * 6));
  });
  return <rectAreaLight ref={ref} position={position} rotation={rotation} width={width} height={height} intensity={0} />;
}

/** Emissive luminance per unit of `strength`, matched to the physical camera exposure */
const GLOW_SCALE = 45;

/**
 * The lit part of a fixture (bulb, diffuser, LED strip): its glow follows
 * the fixture's output. `strength` is the relative glow at full output.
 */
export function GlowMaterial({ out, strength = 3, opacity = 1 }: { out: Output; strength?: number; opacity?: number }) {
  const ref = useRef<MeshStandardMaterial>(null);
  useFrame((_, d) => {
    const m = ref.current;
    if (!m) return;
    m.emissiveIntensity = ease(m.emissiveIntensity, GLOW_SCALE * strength * Math.min(out.level, 1.4), d);
    m.emissive.lerp(out.color, Math.min(1, d * 6));
  });
  return (
    <meshStandardMaterial
      ref={ref}
      color="#f3e6cf"
      emissive={out.color}
      emissiveIntensity={0}
      roughness={0.4}
      toneMapped
      transparent={opacity < 1}
      opacity={opacity}
    />
  );
}
