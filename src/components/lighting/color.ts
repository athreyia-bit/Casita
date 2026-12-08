import { Color } from "three";

/**
 * Colour of a light source at a colour temperature, in kelvin
 * (Tanner Helland's blackbody approximation, good from 1000 K to 40000 K).
 */
export function kelvinToColor(kelvin: number, target = new Color()): Color {
  const t = kelvin / 100;
  let r: number, g: number, b: number;
  if (t <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(t) - 161.1195681661;
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = 255;
  }
  const c = (v: number) => Math.min(255, Math.max(0, v)) / 255;
  return target.setRGB(c(r), c(g), c(b), "srgb");
}

/** Luminous intensity (candela) of a lamp spreading `lumens` evenly over a sphere */
export const pointCandela = (lumens: number) => lumens / (4 * Math.PI);

/** Luminous intensity (candela) of a lamp focusing `lumens` into a cone of full angle `angle` (radians) */
export const spotCandela = (lumens: number, angle: number) => lumens / (2 * Math.PI * (1 - Math.cos(angle / 2)));
