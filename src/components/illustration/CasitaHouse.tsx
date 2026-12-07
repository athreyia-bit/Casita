"use client";

import { animate, motion, useMotionValue, useTransform, type MotionValue, type Variants } from "framer-motion";
import { useEffect, useId } from "react";
import { Butterfly } from "./Butterfly";
import { bloomPath, cluster } from "./rng";

/**
 * CASITA — the signature illustration.
 *
 * A two-storey Colombian colonial house drawn in SVG: whitewashed walls,
 * a terracotta tile roof, a timber balcony with turned balusters, louvred
 * shutters, a little bell-tower, bougainvillea and banana leaves.
 *
 * Everything lives in layers so each part can move on its own:
 *   back   hills, sun, palms       (moves least with the pointer)
 *   house  walls, roof, windows    (middle)
 *   front  banana leaves, ferns    (moves most)
 * plus HTML door leaves that swing open in 3D, and butterflies.
 *
 * The drawing is 1200 × 800 units. The door geometry below is shared with
 * any component that needs to zoom into the doorway.
 */

const W = 1200;
const H = 800;
/** The arched doorway, in drawing units */
const DOOR = { x0: 545, x1: 655, top: 545, bottom: 700 };
/** Door centre as a percentage of the drawing — use as a transform-origin */
export const DOOR_ORIGIN = `${((DOOR.x0 + DOOR.x1) / 2 / W) * 100}% ${(((DOOR.top + DOOR.bottom) / 2) / H) * 100}%`;

const C = {
  wall: "#f4ebdd",
  trim: "#dcc8aa",
  trimDark: "#c9b08e",
  tile: "#c47750",
  tileDark: "#9f5a3a",
  tileLight: "#d9946c",
  wood: "#722f3e",
  woodDark: "#561f2c",
  woodMid: "#7f3646",
  olive: "#68734b",
  oliveDark: "#4b5434",
  ink: "#2b1b18",
};

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  className?: string;
  /** Pointer position (-1…1 on each axis); drives the layer parallax */
  pointer?: { x: MotionValue<number>; y: MotionValue<number> };
  /** Doors open/closed (animated) … */
  open?: boolean;
  /** … or a 0–1 value to drive them directly (e.g. from scroll) */
  doorProgress?: MotionValue<number>;
  /** Makes the doorway clickable (shows the "OPEN" cursor) */
  onDoorClick?: () => void;
  butterflies?: boolean;
  /** Play the entrance: roof settles, shutters open, flowers bloom */
  animateIn?: boolean;
  /** Leave out the foreground plants (for small vignettes) */
  foreground?: boolean;
};

export function CasitaHouse({
  className = "",
  pointer,
  open = false,
  doorProgress,
  onDoorClick,
  butterflies = true,
  animateIn = true,
  foreground = true,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (s: string) => `${uid}-${s}`;

  // Pointer parallax — each layer drifts by a different amount
  const still = useMotionValue(0);
  const px = pointer?.x ?? still;
  const py = pointer?.y ?? still;
  const backX = useTransform(px, (v) => v * -8);
  const backY = useTransform(py, (v) => v * -5);
  const houseX = useTransform(px, (v) => v * -16);
  const houseY = useTransform(py, (v) => v * -9);
  const frontX = useTransform(px, (v) => v * -34);
  const frontY = useTransform(py, (v) => v * -16);
  // The HTML doors follow the house layer (translate % = of the full drawing)
  const doorsX = useTransform(houseX, (v) => `${(v / W) * 100}%`);
  const doorsY = useTransform(houseY, (v) => `${(v / H) * 100}%`);

  // Door swing: either driven from outside, or animated from `open`
  const internal = useMotionValue(0);
  useEffect(() => {
    if (doorProgress) return;
    const controls = animate(internal, open ? 1 : 0, { duration: open ? 1.7 : 1, ease: [0.65, 0, 0.35, 1] });
    return () => controls.stop();
  }, [open, doorProgress, internal]);
  const progress = doorProgress ?? internal;
  const leftSwing = useTransform(progress, [0, 1], [0, 80]);
  const rightSwing = useTransform(progress, [0, 1], [0, -80]);
  const lightUp = useTransform(progress, [0, 1], [0.55, 1]);

  const reveal = animateIn ? { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.25 } } : { initial: "shown", animate: "shown" };

  return (
    <div className={`relative aspect-[3/2] ${className}`}>
      <motion.svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden {...reveal}>
        <defs>
          <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7efe3" />
            <stop offset="1" stopColor="#eadcc6" />
          </linearGradient>
          <radialGradient id={id("room")} cx="50%" cy="65%" r="75%">
            <stop offset="0" stopColor="#f8dca6" />
            <stop offset="0.55" stopColor="#dca06a" />
            <stop offset="1" stopColor="#7d3f2c" />
          </radialGradient>
          <radialGradient id={id("door")} cx="50%" cy="78%" r="80%">
            <stop offset="0" stopColor="#fff0cc" />
            <stop offset="0.35" stopColor="#f2c27d" />
            <stop offset="0.75" stopColor="#b76a3e" />
            <stop offset="1" stopColor="#4a2320" />
          </radialGradient>
          <radialGradient id={id("sun")} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#d9a441" stopOpacity="0.32" />
            <stop offset="1" stopColor="#d9a441" stopOpacity="0" />
          </radialGradient>
          <clipPath id={id("roof")}>
            <polygon points="208,340 992,340 878,226 322,226" />
          </clipPath>
          <clipPath id={id("troof")}>
            <polygon points="748,158 912,158 830,94" />
          </clipPath>
        </defs>

        {/* ── BACK LAYER ───────────────────────────────── */}
        <motion.g style={{ x: backX, y: backY }}>
          <motion.g variants={fade(0)}>
            <circle cx="330" cy="250" r="230" fill={`url(#${id("sun")})`} />
            <path d="M-40 640 C 120 520 260 560 380 520 C 520 470 640 520 760 470 C 900 410 1040 470 1240 420 V 720 H -40 Z" fill={C.olive} opacity="0.16" />
            <path d="M-40 690 C 140 610 300 650 470 610 C 640 570 820 640 980 590 C 1080 560 1160 580 1240 560 V 720 H -40 Z" fill={C.olive} opacity="0.2" />
          </motion.g>
          <motion.g variants={rise(0.3)}>
            <Palm x={1046} base={704} top={318} lean={-16} scale={1} />
            <Palm x={150} base={690} top={402} lean={12} scale={0.7} faint />
          </motion.g>
        </motion.g>

        {/* ── HOUSE LAYER ──────────────────────────────── */}
        <motion.g style={{ x: houseX, y: houseY }}>
          <ellipse cx="600" cy="704" rx="420" ry="12" fill={C.ink} opacity="0.08" />

          {/* bell-tower, rising behind the main roof */}
          <motion.g variants={rise(0.1)}>
            <rect x="772" y="150" width="116" height="190" fill={`url(#${id("wall")})`} />
            <path d="M808 222 V188 a22 22 0 0 1 44 0 V222 Z" fill={C.woodDark} />
            <path d="M812 222 V189 a18 18 0 0 1 36 0 V222 Z" fill={`url(#${id("room")})`} className="glow" />
            <rect x="803" y="220" width="54" height="5" fill={C.trim} />
            <polygon points="748,158 912,158 830,94" fill={C.tile} />
            <Tiles clip={id("troof")} x0={748} x1={912} y0={94} y1={158} />
            <path d="M744 160 H916" stroke={C.tileDark} strokeWidth="5" strokeLinecap="round" />
            <circle cx="830" cy="90" r="4" fill={C.wood} />
          </motion.g>

          {/* walls */}
          <motion.g variants={fade(0)}>
            <rect x="250" y="336" width="700" height="364" fill={`url(#${id("wall")})`} />
            <rect x="250" y="336" width="700" height="16" fill={C.ink} opacity="0.1" />
          </motion.g>

          {/* roof */}
          <motion.g variants={{ hidden: { opacity: 0, y: -26 }, shown: { opacity: 1, y: 0, transition: { duration: 1.3, ease, delay: 0.25 } } }}>
            <polygon points="208,340 992,340 878,226 322,226" fill={C.tile} />
            <Tiles clip={id("roof")} x0={208} x1={992} y0={226} y1={340} />
            <path d="M322 226 H878" stroke={C.tileDark} strokeWidth="6" strokeLinecap="round" />
            {/* tile ends along the eave */}
            <path
              d={Array.from({ length: 56 }, (_, i) => `M${210 + i * 14} 340 a7 7 0 0 0 14 0`).join(" ")}
              fill={C.tileDark}
            />
          </motion.g>

          {/* balcony posts */}
          <rect x="274" y="340" width="8" height="160" fill={C.wood} />
          <rect x="918" y="340" width="8" height="160" fill={C.wood} />

          {/* upper floor: four shuttered windows + a French door with a fanlight */}
          {[340, 470, 730, 860].map((cx, i) => (
            <UpperWindow key={cx} cx={cx} glow={id("room")} delay={1 + i * 0.12} />
          ))}
          <FrenchDoor glow={id("room")} />

          {/* timber balcony */}
          <Balcony />

          {/* ground floor */}
          <rect x="250" y="672" width="700" height="28" fill={C.olive} />
          <rect x="250" y="670" width="700" height="3" fill={C.oliveDark} />
          {[360, 840].map((cx, i) => (
            <GrilledWindow key={cx} cx={cx} glow={id("room")} delay={1.2 + i * 0.12} />
          ))}
          {[490, 710].map((x) => (
            <Lantern key={x} x={x} />
          ))}

          {/* the arched doorway — the heart of the house */}
          <path d="M529 700 V600 a71 71 0 0 1 142 0 V700 Z" fill={C.trim} />
          <path d="M539 700 V600 a61 61 0 0 1 122 0 V700 Z" fill={C.trimDark} />
          <path d="M591 526 H609 L606 543 H594 Z" fill={C.trimDark} />
          <g>
            <path d={`M${DOOR.x0} ${DOOR.bottom} V600 a55 55 0 0 1 110 0 V${DOOR.bottom} Z`} fill="#4a2320" />
            <motion.path d={`M${DOOR.x0} ${DOOR.bottom} V600 a55 55 0 0 1 110 0 V${DOOR.bottom} Z`} fill={`url(#${id("door")})`} style={{ opacity: lightUp }} />
            {/* a glimpse of the courtyard beyond */}
            <motion.g style={{ opacity: lightUp }}>
              <path d="M578 700 V646 a22 22 0 0 1 44 0 V700 Z" fill="#fff3d6" opacity="0.75" />
              <path d="M548 700 L578 676 H622 L652 700" fill="none" stroke="#8a4a2e" strokeWidth="1.2" opacity="0.5" />
              <path d="M600 600 V616" stroke={C.ink} strokeWidth="1.2" opacity="0.6" />
              <circle cx="600" cy="620" r="4.5" fill="#ffe2a6" className="glow" />
            </motion.g>
          </g>

          {/* steps */}
          <rect x="518" y="700" width="164" height="12" fill="#d8c3a5" />
          <rect x="503" y="712" width="194" height="12" fill="#c9b18f" />
          <path d="M518 700 H682 M503 712 H697" stroke={C.ink} strokeOpacity="0.15" />

          {/* potted plants flanking the door */}
          <Pot x={484} delay={1.5} />
          <Pot x={716} delay={1.6} />

          {/* bougainvillea: cascading down the left corner, over the right */}
          <Bougainvillea parts={[[232, 346, 52, 20, 40], [300, 400, 58, 36, 60], [268, 455, 34, 46, 46], [259, 525, 26, 52, 40], [256, 600, 22, 40, 28]]} seed={7} delay={1.6} />
          <Bougainvillea parts={[[918, 468, 42, 28, 44], [944, 515, 22, 40, 28], [905, 168, 30, 20, 26]]} seed={21} delay={1.8} />
        </motion.g>

        {/* ── FRONT LAYER ──────────────────────────────── */}
        {foreground && (
          <motion.g style={{ x: frontX, y: frontY }}>
            <motion.g variants={fade(0.4)}>
              <path d="M503 724 H697 L790 812 H410 Z" fill="#e4d2b6" />
              <path d="M488 740 H712 M470 758 H730 M450 778 H750 M430 798 H770" stroke={C.ink} strokeOpacity="0.08" />
              <path d="M600 728 V810" stroke={C.wood} strokeWidth="2.4" strokeDasharray="0.1 9" strokeLinecap="round" opacity="0.55" />
            </motion.g>
            <motion.g variants={rise(0.9)}>
              <Banana x={176} y={812} />
            </motion.g>
            <motion.g variants={rise(1.05)}>
              <FernClump x={1060} y={812} />
            </motion.g>
          </motion.g>
        )}
      </motion.svg>

      {/* ── DOORS (HTML, so they can swing in real 3D) ── */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ x: doorsX, y: doorsY }}>
        <div
          aria-hidden
          onClick={onDoorClick}
          data-cursor={onDoorClick ? "open" : undefined}
          className={`absolute overflow-hidden ${onDoorClick ? "pointer-events-auto cursor-pointer" : ""}`}
          style={{
            left: `${(DOOR.x0 / W) * 100}%`,
            top: `${(DOOR.top / H) * 100}%`,
            width: `${((DOOR.x1 - DOOR.x0) / W) * 100}%`,
            height: `${((DOOR.bottom - DOOR.top) / H) * 100}%`,
            borderRadius: "50% 50% 0 0 / 35.5% 35.5% 0 0",
            perspective: "600px",
          }}
        >
          <motion.span className="door-leaf door-leaf-l" style={{ rotateY: leftSwing }}>
            <span className="door-ring right-[12%]" />
          </motion.span>
          <motion.span className="door-leaf door-leaf-r" style={{ rotateY: rightSwing }}>
            <span className="door-ring left-[12%]" />
          </motion.span>
        </div>
      </motion.div>

      {butterflies && (
        <>
          <Butterfly className="left-[14%] top-[34%]" color="#c47750" delay={2.2} drift="a" />
          <Butterfly className="left-[70%] top-[16%]" color="#d9a441" delay={3} drift="b" size={22} />
          <Butterfly className="left-[58%] top-[62%]" color="#722f3e" delay={3.6} drift="c" size={18} />
        </>
      )}
    </div>
  );
}

/* ── variants ──────────────────────────────────────── */
const fade = (delay: number): Variants => ({
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 1.2, delay } },
});
const rise = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 40 },
  shown: { opacity: 1, y: 0, transition: { duration: 1.4, ease, delay } },
});

/* ── parts ─────────────────────────────────────────── */

/** Barrel clay tiles: light/dark channels and courses, clipped to a roof */
function Tiles({ clip, x0, x1, y0, y1 }: { clip: string; x0: number; x1: number; y0: number; y1: number }) {
  const cols = Math.ceil((x1 - x0) / 14);
  const courses = Math.ceil((y1 - y0) / 22);
  return (
    <g clipPath={`url(#${clip})`}>
      {Array.from({ length: cols }, (_, i) => (
        <g key={i}>
          <rect x={x0 + i * 14} y={y0} width="3" height={y1 - y0} fill={C.tileDark} opacity="0.55" />
          <rect x={x0 + i * 14 + 6} y={y0} width="4" height={y1 - y0} fill={C.tileLight} opacity="0.5" />
        </g>
      ))}
      {Array.from({ length: courses }, (_, i) => (
        <path key={i} d={`M${x0} ${y0 + 20 + i * 22} H${x1}`} stroke={C.tileDark} strokeOpacity="0.35" strokeWidth="1.5" />
      ))}
    </g>
  );
}

/** Louvred shutter leaf */
function Shutter({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={C.olive} stroke={C.oliveDark} strokeWidth="1.5" />
      <path
        d={Array.from({ length: Math.floor((h - 8) / 7) }, (_, i) => `M${x + 3} ${y + 6 + i * 7} H${x + w - 3}`).join(" ")}
        stroke={C.oliveDark}
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
    </g>
  );
}

/** Shutters that swing open (flip out past their hinges) on entrance */
function Shutters({ x, y, w, h, delay }: { x: number; y: number; w: number; h: number; delay: number }) {
  const half = w / 2;
  const swing = (dir: 1 | -1): Variants => ({
    hidden: { scaleX: 1 },
    shown: { scaleX: -0.9, transition: { duration: 1.4, ease, delay: delay + (dir === 1 ? 0 : 0.08) } },
  });
  return (
    <>
      <motion.g variants={swing(1)} style={{ originX: 0 }}>
        <Shutter x={x} y={y} w={half} h={h} />
      </motion.g>
      <motion.g variants={swing(-1)} style={{ originX: 1 }}>
        <Shutter x={x + half} y={y} w={half} h={h} />
      </motion.g>
    </>
  );
}

function UpperWindow({ cx, glow, delay }: { cx: number; glow: string; delay: number }) {
  return (
    <g>
      <rect x={cx - 36} y="358" width="72" height="9" fill={C.trim} />
      <rect x={cx - 31} y="367" width="62" height="133" fill={C.woodDark} />
      <rect x={cx - 27} y="371" width="54" height="129" fill={`url(#${glow})`} className="glow" />
      <path d={`M${cx} 371 V500 M${cx - 27} 410 H${cx + 27} M${cx - 27} 448 H${cx + 27}`} stroke={C.woodDark} strokeWidth="2" />
      <Shutters x={cx - 27} y={371} w={54} h={100} delay={delay} />
    </g>
  );
}

function FrenchDoor({ glow }: { glow: string }) {
  return (
    <g>
      <path d="M558 500 V408 a42 42 0 0 1 84 0 V500 Z" fill={C.woodDark} />
      <path d="M563 500 V408 a37 37 0 0 1 74 0 V500 Z" fill={`url(#${glow})`} className="glow" />
      <path d="M600 371 V500 M563 408 H637 M600 408 L574 382 M600 408 L626 382" stroke={C.woodDark} strokeWidth="2" />
      <Shutters x={563} y={410} w={74} h={62} delay={0.95} />
    </g>
  );
}

function Balcony() {
  const balusters = Array.from({ length: 50 }, (_, i) => 280 + i * 13);
  return (
    <g>
      {/* exposed beam ends beneath the slab */}
      {Array.from({ length: 17 }, (_, i) => (
        <rect key={i} x={276 + i * 40} y="509" width="8" height="9" fill={C.woodDark} />
      ))}
      {[300, 420, 780, 900].map((x) => (
        <path key={x} d={`M${x - 10} 510 H${x + 10} V516 C ${x + 10} 532 ${x} 540 ${x - 10} 540 Z`} fill={C.wood} />
      ))}
      <rect x="266" y="498" width="668" height="12" fill={C.woodDark} />
      <rect x="266" y="450" width="668" height="8" fill={C.wood} />
      <rect x="266" y="490" width="668" height="8" fill={C.wood} />
      {balusters.map((x) => (
        <g key={x}>
          <rect x={x} y="458" width="4.5" height="32" fill={C.woodMid} />
          <ellipse cx={x + 2.25} cy="474" rx="3.6" ry="6" fill={C.woodMid} />
        </g>
      ))}
      <rect x="266" y="448" width="668" height="2.5" fill="#fff" opacity="0.12" />
    </g>
  );
}

function GrilledWindow({ cx, glow, delay }: { cx: number; glow: string; delay: number }) {
  return (
    <g>
      <path d={`M${cx - 54} 550 H${cx + 54} L${cx + 44} 536 H${cx - 44} Z`} fill={C.tile} />
      <path d={`M${cx - 54} 550 H${cx + 54}`} stroke={C.tileDark} strokeWidth="3" />
      <rect x={cx - 44} y="552" width="88" height="106" fill={C.woodDark} />
      <rect x={cx - 36} y="558" width="72" height="94" fill={`url(#${glow})`} className="glow" />
      <Shutters x={cx - 36} y={558} w={72} h={94} delay={delay} />
      {/* turned timber bars — the reja */}
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={cx - 32 + i * 10.4} y="556" width="3.4" height="98" fill={C.wood} />
      ))}
      <rect x={cx - 44} y="600" width="88" height="3.5" fill={C.wood} />
      <rect x={cx - 48} y="652" width="96" height="8" fill={C.wood} />
      <rect x={cx - 52} y="660" width="104" height="6" fill={C.trim} />
    </g>
  );
}

function Lantern({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 566 h-12`} stroke={C.ink} strokeWidth="2" />
      <path d={`M${x - 9} 574 L${x} 564 L${x + 9} 574 Z`} fill={C.ink} />
      <rect x={x - 7} y="574" width="14" height="20" fill="#f6d49a" className="glow" />
      <rect x={x - 7} y="574" width="14" height="20" fill="none" stroke={C.ink} strokeWidth="1.5" />
      <path d={`M${x - 8} 594 H${x + 8} L${x + 4} 600 H${x - 4} Z`} fill={C.ink} />
      <circle cx={x} cy="584" r="18" fill="#f6d49a" opacity="0.18" className="glow" />
    </g>
  );
}

function Pot({ x, delay }: { x: number; delay: number }) {
  const fronds = [-62, -38, -16, 8, 30, 56];
  return (
    <g>
      <motion.g variants={{ hidden: { opacity: 0, scale: 0.6 }, shown: { opacity: 1, scale: 1, transition: { duration: 1.1, ease, delay } } }} style={{ originY: 1 }}>
        <g className="sway-soft">
          {fronds.map((a, i) => (
            <g key={a} transform={`translate(${x} 658) rotate(${a})`}>
              <path d={`M0 0 Q ${8 - (i % 2) * 4} -22 0 ${-38 - (i % 3) * 6} Q -8 -22 0 0 Z`} fill={i % 2 ? C.olive : C.oliveDark} />
            </g>
          ))}
          <circle cx={x - 10} cy={630} r="4" fill="#b85a6e" />
          <circle cx={x + 12} cy={624} r="3.5" fill="#c9727f" />
          <circle cx={x + 2} cy={618} r="3" fill="#a8475d" />
        </g>
      </motion.g>
      <path d={`M${x - 20} 660 H${x + 20} L${x + 15} 700 H${x - 15} Z`} fill={C.tile} />
      <rect x={x - 23} y="654" width="46" height="8" rx="2" fill={C.tileDark} />
    </g>
  );
}

type Part = [cx: number, cy: number, rx: number, ry: number, n: number];

/** Clusters of bracts that bloom in on entrance, then sway gently */
function Bougainvillea({ parts, seed, delay }: { parts: Part[]; seed: number; delay: number }) {
  return (
    <>
      {parts.map(([cx, cy, rx, ry, n], k) => (
        <motion.g
          key={k}
          variants={{ hidden: { opacity: 0, scale: 0.3 }, shown: { opacity: 1, scale: 1, transition: { duration: 1.2, ease, delay: delay + k * 0.14 } } }}
        >
          <g className={k % 2 ? "sway-soft" : "sway"} style={{ animationDelay: `${-k * 1.3}s` }}>
            {cluster(cx, cy, rx, ry, n, seed + k * 13).map((b, i) => (
              <path key={i} d={bloomPath(b)} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`} fill={b.c} />
            ))}
          </g>
        </motion.g>
      ))}
    </>
  );
}

/** A palm: curved trunk with rings and drooping fronds */
function Palm({ x, base, top, lean, scale, faint }: { x: number; base: number; top: number; lean: number; scale: number; faint?: boolean }) {
  const tx = x + lean;
  const angles = [-160, -128, -96, -60, -24, 8, 40];
  return (
    <g opacity={faint ? 0.55 : 0.9}>
      <path d={`M${x} ${base} C ${x - 4} ${base - 120} ${tx + 4} ${top + 120} ${tx} ${top}`} stroke="#7b5a43" strokeWidth={10 * scale} fill="none" strokeLinecap="round" />
      <path
        d={Array.from({ length: 14 }, (_, i) => {
          const t = i / 14;
          const yy = base - (base - top) * t;
          const xx = x + (tx - x) * t;
          return `M${xx - 5 * scale} ${yy} h${10 * scale}`;
        }).join(" ")}
        stroke="#5e4332"
        strokeWidth="1.4"
      />
      <g className="sway-soft" style={{ transformBox: "view-box", transformOrigin: `${tx}px ${top}px` }}>
        {angles.map((a, i) => (
          <g key={a} transform={`translate(${tx} ${top}) rotate(${a}) scale(${scale})`}>
            <path d={`M0 0 Q 70 ${-34 + (i % 2) * 8} 150 18 Q 72 ${-14 + (i % 2) * 6} 0 0 Z`} fill={i % 2 ? C.olive : C.oliveDark} />
            <path d="M4 0 Q 72 -24 146 16" stroke="#3f4729" strokeWidth="1" fill="none" opacity="0.6" />
          </g>
        ))}
      </g>
    </g>
  );
}

/** Large banana leaves framing the house from the left */
function Banana({ x, y }: { x: number; y: number }) {
  const leaves: [angle: number, len: number, w: number, color: string][] = [
    [-52, 210, 36, C.oliveDark],
    [-28, 250, 40, C.olive],
    [-6, 220, 36, "#7b8659"],
    [18, 236, 38, C.olive],
    [42, 180, 32, C.oliveDark],
  ];
  return (
    <g>
      {leaves.map(([a, len, w, color], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
          <g className="sway" style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${6 + i * 0.7}s` }}>
            <path d={`M0 0 C ${w} ${-len * 0.3} ${w * 0.9} ${-len * 0.85} 0 ${-len} C ${-w * 0.9} ${-len * 0.85} ${-w} ${-len * 0.3} 0 0 Z`} fill={color} />
            <path d={`M0 0 V${-len}`} stroke="#a3ab7f" strokeWidth="2" opacity="0.7" />
            <path
              d={Array.from({ length: 9 }, (_, k) => {
                const yy = -len * (0.18 + k * 0.08);
                const side = k % 2 ? 1 : -1;
                return `M0 ${yy} L ${side * w * 0.8} ${yy - 22}`;
              }).join(" ")}
              stroke="#f2e8d9"
              strokeOpacity="0.35"
              strokeWidth="1.6"
            />
          </g>
        </g>
      ))}
    </g>
  );
}

/** A low clump of ferns in the right foreground */
function FernClump({ x, y }: { x: number; y: number }) {
  const fronds: [angle: number, len: number][] = [[-70, 150], [-44, 190], [-18, 210], [8, 200], [34, 170], [60, 130]];
  return (
    <g>
      {fronds.map(([a, len], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
          <g className="sway-soft" style={{ animationDelay: `${-i * 0.9}s` }}>
            <path d={`M0 0 Q 10 ${-len * 0.5} 0 ${-len}`} stroke={C.oliveDark} strokeWidth="2.4" fill="none" />
            {Array.from({ length: 12 }, (_, k) => {
              const t = (k + 1) / 13;
              const yy = -len * t;
              const s = 20 * (1 - t * 0.7);
              return (
                <g key={k}>
                  <path d={`M2 ${yy} q ${s} -6 ${s * 1.4} ${-s * 0.5}`} stroke={i % 2 ? C.olive : "#7b8659"} strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d={`M-2 ${yy} q ${-s} -6 ${-s * 1.4} ${-s * 0.5}`} stroke={i % 2 ? C.olive : "#7b8659"} strokeWidth="5" strokeLinecap="round" fill="none" />
                </g>
              );
            })}
          </g>
        </g>
      ))}
    </g>
  );
}
