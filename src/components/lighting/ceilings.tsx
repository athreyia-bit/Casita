"use client";

/**
 * CASITA CEILING TREATMENTS
 *
 * Parametric ceilings, sized to fit a room: `width` (x) × `depth` (z), with
 * the ceiling at `height` above the floor. Each one is placed at the
 * room's floor centre. They only add a ceiling layer under the existing
 * structure: no walls, openings or room sizes are changed. All are hidden
 * together by the "ceilings" switch, while the fixtures stay visible.
 *
 * Plaster surfaces face downward only, so from above (or in an exploded
 * view) you can look straight through them to the room below.
 */

import { useMemo, type ReactNode } from "react";
import { DoubleSide, FrontSide } from "three";
import { useLighting } from "./state";
import { plasterBump, terracottaTiles } from "./textures";

type Room = { width: number; depth: number; height: number; position?: [number, number, number] };

const timber = { color: "#7a4e2c", roughness: 0.78 } as const;
const darkTimber = { color: "#5c3a22", roughness: 0.8 } as const;

/** Lime plaster, seen from below, with a soft hand-trowelled texture */
function Plaster({ width, depth, y, tone = "#efe3d0" }: { width: number; depth: number; y: number; tone?: string }) {
  const bump = useMemo(() => {
    const t = plasterBump().clone();
    t.repeat.set(width / 1.5, depth / 1.5);
    t.needsUpdate = true;
    return t;
  }, [width, depth]);
  return (
    <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={tone} roughness={0.95} bumpMap={bump} bumpScale={0.6} side={FrontSide} shadowSide={DoubleSide} />
    </mesh>
  );
}

function Shell({ position, children }: { position?: [number, number, number]; children: ReactNode }) {
  const [state] = useLighting();
  return (
    <group position={position} visible={state.ceilings}>
      {children}
    </group>
  );
}

/** 1 · Lime plaster between exposed timber beams — the warm, domestic default. */
export function BeamCeiling({ width, depth, height, position, spacing = 0.9, beamWidth = 0.14, beamDepth = 0.22 }: Room & { spacing?: number; beamWidth?: number; beamDepth?: number }) {
  const count = Math.max(1, Math.floor(width / spacing));
  const step = width / (count + 1);
  return (
    <Shell position={position}>
      <Plaster width={width} depth={depth} y={height + beamDepth} />
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} position={[-width / 2 + step * (i + 1), height + beamDepth / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[beamWidth, beamDepth, depth]} />
          <meshStandardMaterial {...timber} />
        </mesh>
      ))}
      {/* wall plates the beams bear on */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, height + beamDepth - 0.06, s * (depth / 2 - 0.06)]} receiveShadow>
          <boxGeometry args={[width, 0.12, 0.12]} />
          <meshStandardMaterial {...darkTimber} />
        </mesh>
      ))}
    </Shell>
  );
}

/**
 * 2 · Pitched timber rafters with boarded soffit, rising from `height` at
 * the eaves to `height + rise` at the ridge, with a pair of tie beams.
 */
export function RafterCeiling({ width, depth, height, position, rise = 1.1, spacing = 0.6 }: Room & { rise?: number; spacing?: number }) {
  const half = depth / 2;
  const slope = Math.atan2(rise, half);
  const run = Math.hypot(half, rise);
  const count = Math.floor(width / spacing);
  return (
    <Shell position={position}>
      {[-1, 1].map((s) => (
        <group key={s} position={[0, height + rise / 2, (s * half) / 2]} rotation={[s * slope, 0, 0]}>
          <mesh position={[0, 0.11, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
            <planeGeometry args={[width, run]} />
            <meshStandardMaterial color="#c9a27c" roughness={0.85} side={FrontSide} shadowSide={DoubleSide} />
          </mesh>
          {Array.from({ length: count }, (_, i) => (
            <mesh key={i} position={[-width / 2 + (width / count) * (i + 0.5), 0.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.08, 0.18, run]} />
              <meshStandardMaterial {...timber} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, height + rise + 0.04, 0]} castShadow>
        <boxGeometry args={[width, 0.24, 0.12]} />
        <meshStandardMaterial {...darkTimber} />
      </mesh>
      {[-width / 3, width / 3].map((x) => (
        <mesh key={x} position={[x, height + 0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 0.2, depth]} />
          <meshStandardMaterial {...darkTimber} />
        </mesh>
      ))}
    </Shell>
  );
}

/**
 * 3 · A dropped plaster ceiling with a recessed perimeter cove: the central
 * panel sits `drop` below the ceiling, leaving a `cove`-wide trough all
 * round for concealed LED strips. Soft, indirect, glare-free.
 * Cove-light positions for each side are given by `coveRuns()`.
 */
export function CoveCeiling({ width, depth, height, position, cove = 0.3, drop = 0.18 }: Room & { cove?: number; drop?: number }) {
  const iw = width - cove * 2;
  const id = depth - cove * 2;
  return (
    <Shell position={position}>
      <Plaster width={width} depth={depth} y={height} tone="#f1e6d4" />
      <Plaster width={iw} depth={id} y={height - drop} tone="#f1e6d4" />
      {/* the fascia that hides the strips */}
      {[
        { p: [0, height - drop / 2, id / 2] as const, s: [iw, drop, 0.03] as const },
        { p: [0, height - drop / 2, -id / 2] as const, s: [iw, drop, 0.03] as const },
        { p: [iw / 2, height - drop / 2, 0] as const, s: [0.03, drop, id] as const },
        { p: [-iw / 2, height - drop / 2, 0] as const, s: [0.03, drop, id] as const },
      ].map((f, i) => (
        <mesh key={i} position={[...f.p]} castShadow receiveShadow>
          <boxGeometry args={[...f.s]} />
          <meshStandardMaterial color="#f1e6d4" roughness={0.95} />
        </mesh>
      ))}
    </Shell>
  );
}

/** Where the strips go inside a `CoveCeiling` of the same size: one run per side, on the panel, facing up. */
export function coveRuns({ width, depth, height, cove = 0.3, drop = 0.18 }: Room & { cove?: number; drop?: number }) {
  const iw = width - cove * 2;
  const id = depth - cove * 2;
  const y = height - drop + 0.012;
  const inset = 0.08;
  return [
    { position: [0, y, id / 2 + inset] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], length: iw },
    { position: [0, y, -id / 2 - inset] as [number, number, number], rotation: [0, 0, 0] as [number, number, number], length: iw },
    { position: [iw / 2 + inset, y, 0] as [number, number, number], rotation: [0, Math.PI / 2, 0] as [number, number, number], length: id },
    { position: [-iw / 2 - inset, y, 0] as [number, number, number], rotation: [0, Math.PI / 2, 0] as [number, number, number], length: id },
  ];
}

/** 4 · A timber grid with handmade terracotta tiles set into each coffer — the subtle terracotta detail. */
export function TerracottaCoffers({ width, depth, height, position, cell = 1, rib = 0.1, ribDepth = 0.16 }: Room & { cell?: number; rib?: number; ribDepth?: number }) {
  const nx = Math.max(1, Math.round(width / cell));
  const nz = Math.max(1, Math.round(depth / cell));
  const tiles = useMemo(() => {
    const t = terracottaTiles().clone();
    t.repeat.set(width / 0.6, depth / 0.6);
    t.needsUpdate = true;
    return t;
  }, [width, depth]);
  return (
    <Shell position={position}>
      <mesh position={[0, height + ribDepth, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial map={tiles} roughness={0.9} side={FrontSide} shadowSide={DoubleSide} />
      </mesh>
      {Array.from({ length: nx + 1 }, (_, i) => (
        <mesh key={`x${i}`} position={[-width / 2 + (width / nx) * i, height + ribDepth / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[rib, ribDepth, depth]} />
          <meshStandardMaterial {...timber} />
        </mesh>
      ))}
      {Array.from({ length: nz + 1 }, (_, j) => (
        <mesh key={`z${j}`} position={[0, height + ribDepth / 2 - 0.002, -depth / 2 + (depth / nz) * j]} castShadow receiveShadow>
          <boxGeometry args={[width, ribDepth - 0.004, rib]} />
          <meshStandardMaterial {...timber} />
        </mesh>
      ))}
    </Shell>
  );
}

/** 5 · Open timber pergola rafters: shade and structure that still let daylight through. */
export function PergolaRafters({ width, depth, height, position, spacing = 0.45 }: Room & { spacing?: number }) {
  const count = Math.floor(width / spacing);
  return (
    <Shell position={position}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, height, s * (depth / 2 - 0.1)]} castShadow>
          <boxGeometry args={[width, 0.22, 0.12]} />
          <meshStandardMaterial {...darkTimber} />
        </mesh>
      ))}
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} position={[-width / 2 + (width / count) * (i + 0.5), height + 0.16, 0]} castShadow>
          <boxGeometry args={[0.06, 0.14, depth + 0.3]} />
          <meshStandardMaterial {...timber} />
        </mesh>
      ))}
    </Shell>
  );
}
