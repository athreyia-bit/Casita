"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import { ACESFilmicToneMapping, PCFSoftShadowMap } from "three";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";
import { BeamCeiling, CoveCeiling, coveRuns, PergolaRafters, RafterCeiling, TerracottaCoffers } from "./ceilings";
import { Daylight } from "./Daylight";
import {
  AccentSpot,
  BrassChandelier,
  CeramicPendant,
  CoveLight,
  GardenUplight,
  LinearTaskPendant,
  PathBollard,
  PostLantern,
  RattanPendant,
  RecessedDownlight,
  WallSconce,
} from "./fixtures";
import { LabelOverlay, LabelProjector, LabelsProvider } from "./labels";
import { LightingPanel } from "./LightingPanel";
import { LightingProvider } from "./state";
import { plasterBump } from "./textures";

RectAreaLightUniformsLib.init();

/** Ceiling height of the test bays (m) */
const H = 3;

/**
 * A neutral test bay for the fixture and ceiling library — NOT the CASITA
 * building. Four 4–6 m bays under four ceiling treatments, with plain
 * blocks standing in for a table, an island and a worktop, so each fixture
 * can be seen lighting real surfaces. Once the SketchUp model is exported,
 * the same components are placed into its rooms.
 */
function TestBay() {
  const bump = useMemo(() => {
    const t = plasterBump().clone();
    t.repeat.set(8, 2);
    t.needsUpdate = true;
    return t;
  }, []);
  const wall = { color: "#e8d9c5", roughness: 0.95, bumpMap: bump, bumpScale: 0.5 } as const;
  const block = { color: "#a07450", roughness: 0.7 } as const;
  const cove = { width: 4, depth: 7, height: H };

  return (
    <group>
      {/* floor, back and end walls */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 8]} />
        <meshStandardMaterial color="#b77a55" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.1, -4]} receiveShadow>
        <boxGeometry args={[18, 4.2, 0.2]} />
        <meshStandardMaterial {...wall} />
      </mesh>
      {[-9, 9].map((x) => (
        <mesh key={x} position={[x, 2.1, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.2, 4.2, 8]} />
          <meshStandardMaterial {...wall} />
        </mesh>
      ))}
      {/* bay dividers (short nibs, so the bays read as rooms) */}
      {[-5, -1, 3].map((x) => (
        <mesh key={x} position={[x, 2.1, -3.4]} receiveShadow castShadow>
          <boxGeometry args={[0.2, 4.2, 1.2]} />
          <meshStandardMaterial {...wall} />
        </mesh>
      ))}

      {/* garden strip in front */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 7]} receiveShadow>
        <planeGeometry args={[18, 6]} />
        <meshStandardMaterial color="#5f6b43" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 6.6]} receiveShadow>
        <planeGeometry args={[18, 1.2]} />
        <meshStandardMaterial color="#c9b08d" roughness={1} />
      </mesh>
      {[[-1.5, 8.8], [5.5, 8.8]].map(([x, z]) => (
        <group key={x} position={[x, 0, z]}>
          {[[0, 0.6, 0, 0.7], [0.4, 0.9, 0.2, 0.55], [-0.35, 1, -0.1, 0.5]].map(([px, py, pz, r], i) => (
            <mesh key={i} position={[px, py, pz]} castShadow receiveShadow>
              <sphereGeometry args={[r, 20, 16]} />
              <meshStandardMaterial color="#4f6a3a" roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}

      {/* ── Bay A · timber beams: rattan pendants + sconces ── */}
      <BeamCeiling width={4} depth={8} height={H} position={[-7, 0, 0]} />
      <mesh position={[-7, 0.22, -1]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.44, 0.8]} />
        <meshStandardMaterial {...block} />
      </mesh>
      <RattanPendant position={[-7.45, H + 0.22, -1]} drop={1.6} castShadow label="Woven cane pendant" />
      <RattanPendant position={[-6.55, H + 0.22, -1]} drop={1.45} />
      <WallSconce position={[-8.2, 1.8, -3.9]} label="Lantern sconce" />
      <WallSconce position={[-5.8, 1.8, -3.9]} />

      {/* ── Bay B · plaster with perimeter cove: indirect light only ── */}
      <CoveCeiling {...cove} position={[-3, 0, -0.5]} />
      {coveRuns(cove).map((r, i) => (
        <CoveLight key={i} position={[-3 + r.position[0], r.position[1], -0.5 + r.position[2]]} rotation={r.rotation} length={r.length} label={i === 0 ? "Concealed cove" : undefined} />
      ))}
      <mesh position={[-3, 0.2, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.4, 1.4]} />
        <meshStandardMaterial color="#d8c3a5" roughness={0.9} />
      </mesh>

      {/* ── Bay C · terracotta coffers: ceramic pendants over an island + downlights ── */}
      <TerracottaCoffers width={4} depth={8} height={H} position={[1, 0, 0]} />
      <mesh position={[1, 0.45, -1]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.9, 0.9]} />
        <meshStandardMaterial color="#efe6d8" roughness={0.5} />
      </mesh>
      {[-0.7, 0, 0.7].map((x, i) => (
        <CeramicPendant key={x} position={[1 + x, H + 0.16, -1]} drop={1.35} glaze={["#367B70", "#C47750", "#D9A441"][i]} castShadow={i === 1} label={i === 1 ? "Ceramic pendant" : undefined} />
      ))}
      <RecessedDownlight position={[0, H + 0.16, -3]} label="Recessed downlight" />
      <RecessedDownlight position={[2, H + 0.16, -3]} />

      {/* ── Bay D · pitched rafters: chandelier, task light, accent ── */}
      <RafterCeiling width={6} depth={8} height={H} position={[6, 0, 0]} rise={1.2} />
      <mesh position={[5.2, 0.38, -0.6]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.76, 1]} />
        <meshStandardMaterial {...block} />
      </mesh>
      <BrassChandelier position={[5.2, H + 0.9, -0.6]} drop={2.1} castShadow label="Brass chandelier" />
      <mesh position={[7.6, 0.45, -3.2]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.9, 0.7]} />
        <meshStandardMaterial {...block} />
      </mesh>
      <LinearTaskPendant position={[7.6, H + 0.3, -3.2]} drop={1.7} length={1.2} label="Linear task pendant" />
      {/* a framed panel on the back wall for the accent spot */}
      <mesh position={[4.6, 1.75, -3.88]} castShadow>
        <boxGeometry args={[1.1, 0.8, 0.04]} />
        <meshStandardMaterial color="#8e354d" roughness={0.8} />
      </mesh>
      <AccentSpot position={[4.6, H + 0.1, -2.4]} target={[0, -1.35, -1.46]} castShadow label="Accent spot" />

      {/* ── outside ── */}
      {[-7.5, -2.5, 2.5, 7.5].map((x, i) => (
        <PathBollard key={x} position={[x, 0, 6]} label={i === 0 ? "Path bollard" : undefined} />
      ))}
      <PostLantern position={[-3.4, 0, 7.6]} label="Garden post lantern" />
      <GardenUplight position={[5.5, 0, 7.6]} target={[0, 1.5, 1.2]} label="Garden uplight" />
      <PergolaRafters width={3.2} depth={2.4} height={2.6} position={[-6.6, 0, 9]} />
      {[[-8.1, 7.9], [-5.1, 7.9], [-8.1, 10.1], [-5.1, 10.1]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 1.3, z]} castShadow>
          <boxGeometry args={[0.14, 2.6, 0.14]} />
          <meshStandardMaterial color="#5c3a22" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/** The fixture & ceiling library in a test bay, with the lighting controls beside it. */
export default function FixtureLab() {
  return (
    <LightingProvider>
      <LabelsProvider>
      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ink sm:aspect-[16/10] lg:aspect-auto lg:h-[min(78vh,760px)]">
          <Canvas
            shadows={{ type: PCFSoftShadowMap }}
            dpr={[1, 1.75]}
            camera={{ position: [0, 3.4, 11.5], fov: 48, near: 0.05, far: 120 }}
            gl={{ antialias: true, toneMapping: ACESFilmicToneMapping }}
          >
            <Daylight />
            <TestBay />
            <LabelProjector />
            <OrbitControls target={[0, 1.5, -1]} minDistance={2} maxDistance={28} maxPolarAngle={Math.PI * 0.62} enableDamping />
          </Canvas>
          <LabelOverlay />
          <p className="pointer-events-none absolute bottom-3 left-4 text-[11px] text-paper/70">Drag to orbit · scroll or pinch to zoom · right-drag to pan</p>
        </div>
        <LightingPanel />
      </div>
      </LabelsProvider>
    </LightingProvider>
  );
}
