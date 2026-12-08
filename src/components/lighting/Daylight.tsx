"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Color, type DirectionalLight, type HemisphereLight } from "three";
import { kelvinToColor } from "./color";
import { useLighting } from "./state";

/*
 * Physical units: the sun and sky are in lux and the camera exposure is set
 * the way a photographer would, so lamps measured in candela read
 * correctly against daylight. Interiors at night: ~100–300 lux.
 */
const DAY = { sun: 2600, sky: 380, exposure: 0.006, bg: new Color("#d9e4ea") };
const NIGHT = { sun: 0, sky: 2.5, exposure: 0.05, bg: new Color("#1c1512") };
const sunColor = kelvinToColor(5600);
const skyDay = new Color("#eef0f2");
const skyNight = new Color("#5a6b8c");

/**
 * Daylight and night sky. By day a warm sun casts shadows and the sky fills
 * the room, and the camera exposure drops so artificial light reads as it
 * would in daylight; at night only a faint moonlit sky remains.
 * Changes ease in over about a second.
 */
export function Daylight({ sunPosition = [8, 14, 12] as [number, number, number], shadowSize = 14 }) {
  const [state] = useLighting();
  const sun = useRef<DirectionalLight>(null);
  const sky = useRef<HemisphereLight>(null);

  useFrame(({ gl, scene }, d) => {
    const t = state.time === "day" ? DAY : NIGHT;
    const k = Math.min(1, d * 3);
    if (sun.current) sun.current.intensity += (t.sun - sun.current.intensity) * k;
    if (sky.current) {
      sky.current.intensity += (t.sky - sky.current.intensity) * k;
      sky.current.color.lerp(state.time === "day" ? skyDay : skyNight, k);
    }
    gl.toneMappingExposure += (t.exposure - gl.toneMappingExposure) * k;
    if (scene.background instanceof Color) scene.background.lerp(t.bg, k);
    else scene.background = t.bg.clone();
  });

  return (
    <>
      <hemisphereLight ref={sky} args={["#cfe0ff", "#6b4a33", 0]} />
      <directionalLight
        ref={sun}
        position={sunPosition}
        color={sunColor}
        intensity={0}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-shadowSize}
        shadow-camera-right={shadowSize}
        shadow-camera-top={shadowSize}
        shadow-camera-bottom={-shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={60}
      />
    </>
  );
}
