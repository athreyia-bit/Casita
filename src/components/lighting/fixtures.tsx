"use client";

/**
 * CASITA LIGHT FIXTURES
 *
 * Every fixture is a real 3D object (shade, frame, cord, canopy, lamp) with
 * a physically based light source inside it, so it lights the surfaces
 * around it with inverse-square falloff and, where `castShadow` is set,
 * real shadows. Dimensions are in metres and match typical products.
 *
 * Mounting points:
 *  - ceiling fixtures: `position` is the point on the ceiling; `drop` is
 *    the distance from the ceiling to the bottom of the fixture
 *  - wall fixtures: `position` is the point on the wall; they face +z
 *  - ground fixtures: `position` is the point on the ground
 */

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { CatmullRomCurve3, DoubleSide, Group, LatheGeometry, Vector2, Vector3 } from "three";
import { pointCandela, spotCandela } from "./color";
import { FixturePoint, FixtureRect, FixtureSpot, GlowMaterial, useOutput, type Output } from "./FixtureLight";
import { type LightLayer } from "./state";
import { caneWeave } from "./textures";
import { LabelAnchor } from "./labels";

type V3 = [number, number, number];

type Base = {
  position: V3;
  rotation?: V3;
  /** Colour temperature in kelvin */
  kelvin?: number;
  /** Lamp output in lumens */
  lumens?: number;
  castShadow?: boolean;
  dimmable?: boolean;
  layer?: LightLayer;
  label?: string;
};

/* ── materials ─────────────────────────────────────────────── */

const Brass = () => <meshStandardMaterial color="#b4924f" metalness={1} roughness={0.32} />;
const AgedIron = () => <meshStandardMaterial color="#2e2724" metalness={0.75} roughness={0.55} />;
const Cord = () => <meshStandardMaterial color="#3b2b24" roughness={0.8} />;
const Ivory = () => <meshStandardMaterial color="#efe4cf" roughness={0.6} />;

/* ── shared parts ──────────────────────────────────────────── */

/** Wraps a fixture: places it, hides it with its layer, and shows its label. */
function Mount({ position, rotation, out, label, labelY = 0, children }: { position: V3; rotation?: V3; out: Output; label?: string; labelY?: number; children: ReactNode }) {
  return (
    <group position={position} rotation={rotation} visible={out.visible}>
      {children}
      {label && <LabelAnchor text={label} position={[0, labelY, 0]} />}
    </group>
  );
}

/** Ceiling canopy and a cord of `length` hanging straight down */
function Suspension({ length, children = <Cord /> }: { length: number; children?: ReactNode }) {
  return (
    <>
      <mesh position={[0, -0.012, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.024, 24]} />
        <Brass />
      </mesh>
      <mesh position={[0, -length / 2, 0]}>
        <cylinderGeometry args={[0.004, 0.004, length, 6]} />
        {children}
      </mesh>
    </>
  );
}

/** A lamp you can see: a small glowing bulb */
function Bulb({ out, radius = 0.035, position = [0, 0, 0] as V3, strength = 4 }: { out: Output; radius?: number; position?: V3; strength?: number }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 16, 12]} />
      <GlowMaterial out={out} strength={strength} />
    </mesh>
  );
}

function lathe(points: [number, number][], segments = 48) {
  return new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), segments);
}

/* ── 1 · Woven cane / rattan pendant ───────────────────────── */

/** A wide woven-cane dome (Ø 50 cm). Light leaks through the weave and casts its pattern when `castShadow` is on. */
export function RattanPendant({ position, drop = 0.9, kelvin = 2700, lumens = 800, castShadow, dimmable = true, layer = "decorative", label }: Base & { drop?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  const weave = useMemo(() => {
    const t = caneWeave().clone();
    t.repeat.set(14, 4);
    t.needsUpdate = true;
    return t;
  }, []);
  const shade = useMemo(
    () => lathe([[0.025, 0], [0.11, -0.02], [0.19, -0.07], [0.235, -0.15], [0.25, -0.24], [0.248, -0.3]]),
    [],
  );
  const top = drop - 0.3;
  return (
    <Mount position={position} out={out} label={label} labelY={-drop - 0.12}>
      <Suspension length={top} />
      <group position={[0, -top, 0]}>
        <mesh geometry={shade} castShadow={castShadow}>
          <meshStandardMaterial map={weave} alphaTest={0.45} side={DoubleSide} roughness={0.85} color="#e9cfa1" />
        </mesh>
        <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.248, 0.008, 8, 48]} />
          <meshStandardMaterial color="#9a6c3a" roughness={0.8} />
        </mesh>
        <Bulb out={out} position={[0, -0.13, 0]} radius={0.045} />
        <FixturePoint out={out} candela={pointCandela(lumens)} position={[0, -0.13, 0]} castShadow={castShadow} />
      </group>
    </Mount>
  );
}

/* ── 2 · Handmade ceramic pendant ──────────────────────────── */

/** A glazed, hand-thrown ceramic bell (Ø 28 cm) throwing a soft pool of light downward. */
export function CeramicPendant({
  position,
  drop = 0.9,
  kelvin = 2700,
  lumens = 700,
  glaze = "#367B70",
  castShadow,
  dimmable = true,
  layer = "decorative",
  label,
}: Base & { drop?: number; glaze?: string }) {
  const out = useOutput(layer, kelvin, dimmable);
  const pts: [number, number][] = [[0.016, 0], [0.045, -0.015], [0.075, -0.07], [0.11, -0.15], [0.135, -0.21], [0.14, -0.235]];
  const outer = useMemo(() => lathe(pts), []); // eslint-disable-line react-hooks/exhaustive-deps
  const inner = useMemo(() => lathe(pts.map(([x, y]) => [x * 0.95, y * 0.98] as [number, number])), []); // eslint-disable-line react-hooks/exhaustive-deps
  const top = drop - 0.235;
  return (
    <Mount position={position} out={out} label={label} labelY={-drop - 0.12}>
      <Suspension length={top} />
      <group position={[0, -top, 0]}>
        <mesh geometry={outer} castShadow>
          <meshPhysicalMaterial color={glaze} roughness={0.35} clearcoat={0.8} clearcoatRoughness={0.25} side={DoubleSide} />
        </mesh>
        <mesh geometry={inner}>
          <meshStandardMaterial color="#f1e7d6" roughness={0.7} side={DoubleSide} />
        </mesh>
        <Bulb out={out} position={[0, -0.12, 0]} radius={0.032} />
        <FixtureSpot out={out} candela={spotCandela(lumens, 1.3)} position={[0, -0.12, 0]} target={[0, -3, 0]} angle={0.65} penumbra={0.8} castShadow={castShadow} />
      </group>
    </Mount>
  );
}

/* ── 3 · Warm brass chandelier ─────────────────────────────── */

/** Six-arm aged-brass chandelier (Ø 80 cm) with candle sleeves. */
export function BrassChandelier({ position, drop = 1.1, kelvin = 2400, lumens = 1500, arms = 6, castShadow, dimmable = true, layer = "decorative", label }: Base & { drop?: number; arms?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  const hubY = -drop + 0.12;
  const curve = useMemo(
    () =>
      new CatmullRomCurve3([new Vector3(0.03, 0, 0), new Vector3(0.18, -0.06, 0), new Vector3(0.32, -0.02, 0), new Vector3(0.36, 0.1, 0)]),
    [],
  );
  return (
    <Mount position={position} out={out} label={label} labelY={-drop - 0.12}>
      <Suspension length={-hubY}>
        <Brass />
      </Suspension>
      <group position={[0, hubY, 0]}>
        {/* hub, finial and lower ring */}
        <mesh castShadow>
          <sphereGeometry args={[0.06, 24, 16]} />
          <Brass />
        </mesh>
        <mesh position={[0, -0.1, 0]} castShadow>
          <coneGeometry args={[0.025, 0.1, 16]} />
          <Brass />
        </mesh>
        <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.007, 8, 48]} />
          <Brass />
        </mesh>
        {Array.from({ length: arms }, (_, i) => (
          <group key={i} rotation={[0, (i / arms) * Math.PI * 2, 0]}>
            <mesh castShadow>
              <tubeGeometry args={[curve, 24, 0.009, 8, false]} />
              <Brass />
            </mesh>
            <mesh position={[0.36, 0.1, 0]}>
              <cylinderGeometry args={[0.03, 0.022, 0.02, 16]} />
              <Brass />
            </mesh>
            <mesh position={[0.36, 0.16, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.1, 12]} />
              <Ivory />
            </mesh>
            <mesh position={[0.36, 0.23, 0]}>
              <sphereGeometry args={[0.016, 12, 10]} />
              <GlowMaterial out={out} strength={6} />
            </mesh>
          </group>
        ))}
        <FixturePoint out={out} candela={pointCandela(lumens)} position={[0, 0.2, 0]} castShadow={castShadow} />
      </group>
    </Mount>
  );
}

/* ── 4 · Traditional wall sconce (colonial lantern) ────────── */

/** A small square lantern of aged iron and amber glass: four posts, a pyramid cap and a candle lamp. */
function Lantern({ out, size = 0.14, height = 0.24 }: { out: Output; size?: number; height?: number }) {
  const h = size / 2;
  return (
    <group>
      {[[-h, -h], [h, -h], [-h, h], [h, h]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0, z]} castShadow>
          <boxGeometry args={[0.012, height, 0.012]} />
          <AgedIron />
        </mesh>
      ))}
      <mesh position={[0, height / 2 + 0.05, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[size * 0.85, 0.1, 4]} />
        <AgedIron />
      </mesh>
      <mesh position={[0, -height / 2 - 0.008, 0]} castShadow>
        <boxGeometry args={[size + 0.03, 0.016, size + 0.03]} />
        <AgedIron />
      </mesh>
      <mesh>
        <boxGeometry args={[size, height, size]} />
        <meshPhysicalMaterial color="#f3c98a" transparent opacity={0.22} roughness={0.15} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.08, 12]} />
        <Ivory />
      </mesh>
      <Bulb out={out} position={[0, 0.02, 0]} radius={0.018} strength={6} />
    </group>
  );
}

/** Wall-mounted lantern on a curled iron bracket; mount around 1.8 m. */
export function WallSconce({ position, rotation, kelvin = 2400, lumens = 400, castShadow, dimmable = true, layer = "decorative", label }: Base) {
  const out = useOutput(layer, kelvin, dimmable);
  const arm = useMemo(() => new CatmullRomCurve3([new Vector3(0, 0, 0), new Vector3(0, 0.06, 0.1), new Vector3(0, 0.08, 0.2)]), []);
  return (
    <Mount position={position} rotation={rotation} out={out} label={label} labelY={0.36}>
      <mesh position={[0, 0, 0.008]}>
        <boxGeometry args={[0.09, 0.2, 0.016]} />
        <AgedIron />
      </mesh>
      <mesh>
        <tubeGeometry args={[arm, 16, 0.008, 8, false]} />
        <AgedIron />
      </mesh>
      <group position={[0, -0.08, 0.2]}>
        <Lantern out={out} />
        <FixturePoint out={out} candela={pointCandela(lumens)} position={[0, 0.02, 0]} castShadow={castShadow} />
      </group>
    </Mount>
  );
}

/* ── 5 · Recessed downlight ────────────────────────────────── */

/** A Ø 9 cm recessed downlight with a deep, glare-free reflector. */
export function RecessedDownlight({ position, kelvin = 3000, lumens = 900, beam = 0.7, castShadow, dimmable = true, layer = "ambient", label }: Base & { beam?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  return (
    <Mount position={position} out={out} label={label} labelY={-0.2}>
      <mesh position={[0, -0.004, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.008, 32, 1, true]} />
        <meshStandardMaterial color="#e9e1d4" roughness={0.5} side={DoubleSide} />
      </mesh>
      <mesh position={[0, -0.0075, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.045, 0.056, 32]} />
        <meshStandardMaterial color="#e9e1d4" roughness={0.5} side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.045, 0.03, 0.06, 32, 1, true]} />
        <meshStandardMaterial color="#c9b79c" metalness={0.6} roughness={0.35} side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0.055, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.03, 24]} />
        <GlowMaterial out={out} strength={5} />
      </mesh>
      <FixtureSpot out={out} candela={spotCandela(lumens, beam)} position={[0, -0.01, 0]} target={[0, -3, 0]} angle={beam / 2 + 0.15} penumbra={0.7} castShadow={castShadow} />
    </Mount>
  );
}

/* ── 6 · Concealed cove light ──────────────────────────────── */

/**
 * A concealed LED strip in an aluminium channel, `length` metres long,
 * washing the ceiling (`aim="up"`) or a wall (`aim="out"`) with soft light.
 */
export function CoveLight({ position, rotation, length = 3, aim = "up", kelvin = 2700, lumensPerMetre = 600, dimmable = true, layer = "ambient", label }: Base & { length?: number; aim?: "up" | "out"; lumensPerMetre?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  const area = length * 0.04;
  const nits = (lumensPerMetre * length) / (Math.PI * area);
  return (
    <Mount position={position} rotation={rotation} out={out} label={label} labelY={0.25}>
      <mesh>
        <boxGeometry args={[length, 0.02, 0.03]} />
        <meshStandardMaterial color="#b9b6b0" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh position={aim === "up" ? [0, 0.0105, 0] : [0, 0, 0.0155]} rotation={aim === "up" ? [-Math.PI / 2, 0, 0] : [0, 0, 0]}>
        <planeGeometry args={[length - 0.02, 0.018]} />
        <GlowMaterial out={out} strength={4} />
      </mesh>
      <FixtureRect out={out} nits={nits} width={length} height={0.04} position={aim === "up" ? [0, 0.02, 0] : [0, 0, 0.02]} rotation={aim === "up" ? [Math.PI / 2, 0, 0] : [0, Math.PI, 0]} />
    </Mount>
  );
}

/* ── 7 · Linear task pendant ───────────────────────────────── */

/** An aged-brass linear pendant (120 cm) with an opal diffuser: even light along a worktop or island. */
export function LinearTaskPendant({ position, rotation, drop = 1.1, length = 1.2, kelvin = 3000, lumens = 2400, dimmable = true, layer = "task", label }: Base & { drop?: number; length?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  const area = (length - 0.04) * 0.045;
  return (
    <Mount position={position} rotation={rotation} out={out} label={label} labelY={-drop - 0.12}>
      {[-length / 2 + 0.08, length / 2 - 0.08].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <Suspension length={drop - 0.05} />
        </group>
      ))}
      <group position={[0, -drop + 0.025, 0]}>
        <mesh castShadow>
          <boxGeometry args={[length, 0.05, 0.065]} />
          <Brass />
        </mesh>
        <mesh position={[0, -0.0255, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[length - 0.04, 0.045]} />
          <GlowMaterial out={out} strength={3} />
        </mesh>
        <FixtureRect out={out} nits={lumens / (Math.PI * area)} width={length - 0.04} height={0.045} position={[0, -0.027, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      </group>
    </Mount>
  );
}

/* ── 8 · Adjustable accent spot ────────────────────────────── */

/** A small adjustable spot on a yoke, aimed at `target` (relative to the fixture) — for art, textures and plants. */
export function AccentSpot({ position, target = [0, -2, 1], kelvin = 3000, lumens = 450, beam = 0.4, castShadow, dimmable = true, layer = "accent", label }: Base & { target?: V3; beam?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  const head = useRef<Group>(null);
  useLayoutEffect(() => {
    const h = head.current;
    if (!h?.parent) return;
    h.parent.updateWorldMatrix(true, false);
    const world = h.parent.localToWorld(new Vector3(...target));
    h.lookAt(world); // +z of the head points at the target
  }, [target]);
  return (
    <Mount position={position} out={out} label={label} labelY={-0.25}>
      <mesh position={[0, -0.015, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.03, 20]} />
        <AgedIron />
      </mesh>
      <group ref={head} position={[0, -0.08, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.028, 0.11, 20]} />
          <AgedIron />
        </mesh>
        <mesh position={[0, 0, 0.056]}>
          <circleGeometry args={[0.022, 20]} />
          <GlowMaterial out={out} strength={5} />
        </mesh>
      </group>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[0.012, 0.06, 0.012]} />
        <AgedIron />
      </mesh>
      <FixtureSpot out={out} candela={spotCandela(lumens, beam)} position={[0, -0.08, 0]} target={target} angle={beam / 2 + 0.06} penumbra={0.45} castShadow={castShadow} />
    </Mount>
  );
}

/* ── 9 · Pathway bollard ───────────────────────────────────── */

/** A 60 cm louvred bollard that lights only the ground around it — for paths and circulation. */
export function PathBollard({ position, kelvin = 2700, lumens = 180, dimmable = false, layer = "path", label }: Base) {
  const out = useOutput(layer, kelvin, dimmable);
  return (
    <Mount position={position} out={out} label={label} labelY={0.85}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.05, 0.5, 20]} />
        <AgedIron />
      </mesh>
      {[0.53, 0.565].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <cylinderGeometry args={[0.075, 0.075, 0.012, 24]} />
          <AgedIron />
        </mesh>
      ))}
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.016, 24]} />
        <AgedIron />
      </mesh>
      <mesh position={[0, 0.535, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.05, 20]} />
        <GlowMaterial out={out} strength={4} />
      </mesh>
      <FixturePoint out={out} candela={pointCandela(lumens)} position={[0, 0.5, 0]} distance={5} />
    </Mount>
  );
}

/* ── 10 · Garden post lantern ──────────────────────────────── */

/** A 1.6 m garden post topped with an iron lantern. */
export function PostLantern({ position, kelvin = 2400, lumens = 350, castShadow, dimmable = false, layer = "outdoor", label }: Base) {
  const out = useOutput(layer, kelvin, dimmable);
  return (
    <Mount position={position} out={out} label={label} labelY={2}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.045, 1.4, 16]} />
        <AgedIron />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.11, 0.08, 20]} />
        <AgedIron />
      </mesh>
      <group position={[0, 1.55, 0]}>
        <Lantern out={out} size={0.16} height={0.26} />
        <FixturePoint out={out} candela={pointCandela(lumens)} position={[0, 0.02, 0]} castShadow={castShadow} />
      </group>
    </Mount>
  );
}

/* ── 11 · Garden uplight ───────────────────────────────────── */

/** A ground-spike uplight washing a tree, a wall or a planted bed from below. */
export function GardenUplight({ position, target = [0, 3, 0.4], kelvin = 2700, lumens = 300, beam = 0.6, dimmable = false, layer = "outdoor", label }: Base & { target?: V3; beam?: number }) {
  const out = useOutput(layer, kelvin, dimmable);
  return (
    <Mount position={position} out={out} label={label} labelY={0.4}>
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.04, 0.12, 16]} />
        <AgedIron />
      </mesh>
      <mesh position={[0, 0.121, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.026, 20]} />
        <GlowMaterial out={out} strength={5} />
      </mesh>
      <FixtureSpot out={out} candela={spotCandela(lumens, beam)} position={[0, 0.13, 0]} target={target} angle={beam / 2 + 0.1} penumbra={0.6} />
    </Mount>
  );
}
