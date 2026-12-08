"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CharacterSpace } from "@/content/concept";

/**
 * Original illustrated scenes, one per character-inspired space. They show
 * places, light and materials only (no film characters); film stills sit
 * beside them as taped prints.
 */
export function SpaceArt({ motif }: { motif: CharacterSpace["motif"] }) {
  const still = useReducedMotion();
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, delay, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      {motif === "highlands" && (
        <g>
          <defs>
            <linearGradient id="hl-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3e6cf" />
              <stop offset="1" stopColor="#dfe0c6" />
            </linearGradient>
          </defs>
          <rect width="400" height="500" fill="url(#hl-sky)" />
          <circle cx="285" cy="130" r="34" fill="#e9c27a" opacity="0.75" />
          <path d="M0 260 L70 170 L120 215 L190 120 L260 205 L320 150 L400 230 V500 H0Z" fill="#b8bf9c" />
          <motion.rect
            x="-60" y="220" width="520" height="26" rx="13" fill="#fbf4e6" opacity="0.55"
            animate={still ? undefined : { x: [-60, -20, -60] }} transition={loop(14)}
          />
          <path d="M0 320 L60 250 L130 300 L200 220 L280 300 L350 255 L400 290 V500 H0Z" fill="#8f9773" />
          <motion.rect
            x="-40" y="292" width="500" height="20" rx="10" fill="#fbf4e6" opacity="0.45"
            animate={still ? undefined : { x: [-40, -80, -40] }} transition={loop(18, 2)}
          />
          <path d="M0 390 C80 340 150 360 220 335 C290 312 350 340 400 330 V500 H0Z" fill="#68734b" />
          {/* wax palms */}
          {[
            [70, 352, 150],
            [112, 344, 190],
            [318, 330, 170],
          ].map(([x, y, h], i) => (
            <g key={i} stroke="#4a5236" strokeLinecap="round">
              <line x1={x} y1={y} x2={x + 2} y2={y - h} strokeWidth="2.4" />
              {[-60, -25, 15, 50].map((a) => (
                <path key={a} d={`M${x + 2} ${y - h} q ${a / 2} -14 ${a} 6`} fill="none" strokeWidth="2" />
              ))}
            </g>
          ))}
          {/* a place to pause */}
          <path d="M0 440 C120 410 260 420 400 400 V500 H0Z" fill="#59623f" />
          <g fill="#8d5a3b">
            <rect x="176" y="420" width="86" height="7" rx="2" />
            <rect x="182" y="427" width="4" height="18" />
            <rect x="252" y="427" width="4" height="18" />
            <rect x="176" y="404" width="86" height="6" rx="2" opacity="0.85" />
          </g>
        </g>
      )}

      {motif === "nest" && (
        <g>
          <rect width="400" height="500" fill="#ead9c0" />
          <path d="M110 330 V150 a90 90 0 0 1 180 0 V330Z" fill="#dcc4a3" />
          <path d="M130 330 V158 a70 70 0 0 1 140 0 V330Z" fill="#cfae86" opacity="0.6" />
          {/* pendant + glow */}
          <line x1="200" y1="0" x2="200" y2="170" stroke="#4a2c27" strokeWidth="1.5" />
          <motion.circle cx="200" cy="196" r="90" fill="#f6d9a0" opacity="0.35" animate={still ? undefined : { opacity: [0.25, 0.42, 0.25] }} transition={loop(5)} />
          <path d="M176 170 h48 l-10 26 h-28z" fill="#b5843c" />
          {/* floor */}
          <rect y="330" width="400" height="170" fill="#c9a983" />
          <path d="M0 330 H400" stroke="#4a2c27" strokeOpacity="0.15" />
          {/* the woven nest pod: a half-enclosed shell with a bench inside */}
          <ellipse cx="200" cy="452" rx="170" ry="22" fill="#4a2c27" opacity="0.18" />
          <path d="M60 450 V300 a140 140 0 0 1 280 0 V450Z" fill="#9a6644" />
          {Array.from({ length: 11 }).map((_, i) => (
            <path
              key={i}
              d={`M${62} ${450 - i * 26} Q 200 ${428 - i * 26 - (i > 5 ? (i - 5) * 6 : 0)} 338 ${450 - i * 26}`}
              fill="none" stroke="#6b4129" strokeWidth="2.2" strokeOpacity="0.55"
              clipPath="url(#nest-shell)"
            />
          ))}
          <clipPath id="nest-shell">
            <path d="M60 450 V300 a140 140 0 0 1 280 0 V450Z" />
          </clipPath>
          <path d="M104 450 V318 a96 96 0 0 1 192 0 V450Z" fill="#f1dcb8" />
          <motion.path d="M104 450 V318 a96 96 0 0 1 192 0 V450Z" fill="#f6d9a0" animate={still ? undefined : { opacity: [0.25, 0.5, 0.25] }} transition={loop(5)} />
          {/* curved bench and cushions */}
          <path d="M112 450 V408 Q 200 384 288 408 V450Z" fill="#722f3e" />
          <path d="M112 408 Q 200 384 288 408 V420 Q 200 398 112 420Z" fill="#8c3b4c" />
          <ellipse cx="148" cy="402" rx="20" ry="13" fill="#c47750" />
          <ellipse cx="200" cy="393" rx="20" ry="13" fill="#b5843c" />
          <ellipse cx="252" cy="402" rx="20" ry="13" fill="#68734b" />
          {/* low table */}
          <ellipse cx="200" cy="462" rx="46" ry="10" fill="#8d5a3b" />
          <rect x="196" y="462" width="8" height="22" fill="#6b4129" />
        </g>
      )}

      {motif === "hearth" && (
        <g>
          <rect width="400" height="500" fill="#efdcc0" />
          {/* tiled wall band */}
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 40} 250)`}>
              <rect width="40" height="40" fill={i % 2 ? "#e2c9a6" : "#ead6b8"} />
              <path d="M20 6 L34 20 L20 34 L6 20Z" fill="none" stroke="#b5843c" strokeOpacity="0.55" />
            </g>
          ))}
          {/* the oven / hearth */}
          <path d="M90 290 V170 a110 100 0 0 1 220 0 V290Z" fill="#c47750" />
          <path d="M140 290 V200 a60 56 0 0 1 120 0 V290Z" fill="#4a2c27" />
          <motion.ellipse cx="200" cy="278" rx="52" ry="20" fill="#e9a64a" animate={still ? undefined : { opacity: [0.7, 1, 0.7], ry: [18, 22, 18] }} transition={loop(2.4)} />
          <ellipse cx="200" cy="282" rx="30" ry="9" fill="#f6d9a0" />
          {/* hanging herbs */}
          <line x1="40" y1="40" x2="360" y2="40" stroke="#8d5a3b" strokeWidth="3" />
          {[70, 120, 290, 335].map((x, i) => (
            <g key={x} stroke="#68734b" strokeWidth="2" strokeLinecap="round" fill="none">
              <line x1={x} y1="40" x2={x} y2={86 + (i % 2) * 12} />
              <path d={`M${x} ${60 + (i % 2) * 6} q -12 8 -14 22 M${x} ${66 + (i % 2) * 6} q 12 8 14 22`} />
            </g>
          ))}
          {/* the shared table */}
          <rect x="20" y="330" width="360" height="16" rx="4" fill="#8d5a3b" />
          <rect y="346" width="400" height="154" fill="#d8bd97" />
          <rect x="40" y="346" width="10" height="110" fill="#6b4129" />
          <rect x="350" y="346" width="10" height="110" fill="#6b4129" />
          {/* pot with steam */}
          <path d="M170 330 v-34 h60 v34z" fill="#722f3e" />
          <rect x="162" y="290" width="76" height="9" rx="4" fill="#5a2431" />
          {[180, 200, 220].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x} 284 c -10 -16 10 -24 0 -40 c -10 -16 10 -24 0 -40`}
              fill="none" stroke="#fbf4e6" strokeWidth="3" strokeLinecap="round"
              animate={still ? undefined : { opacity: [0, 0.8, 0], y: [6, -10, -22] }}
              transition={loop(3.2, i * 0.9)}
            />
          ))}
          {/* bowls */}
          {[90, 300].map((x) => (
            <path key={x} d={`M${x - 22} 322 a22 12 0 0 0 44 0z`} fill="#68734b" />
          ))}
          <circle cx="128" cy="320" r="7" fill="#c47750" />
          <circle cx="140" cy="324" r="5" fill="#d9a441" />
        </g>
      )}

      {motif === "valley" && (
        <g>
          <defs>
            <linearGradient id="bv-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6e7d4" />
              <stop offset="1" stopColor="#f0d8c7" />
            </linearGradient>
          </defs>
          <rect width="400" height="500" fill="url(#bv-sky)" />
          <path d="M0 240 C90 190 170 230 250 200 C320 175 370 200 400 190 V500 H0Z" fill="#a9b088" />
          <path d="M0 300 C100 260 220 290 400 250 V500 H0Z" fill="#8f9773" />
          {/* raised beds, rows of flowers */}
          {[0, 1, 2, 3].map((r) => {
            const y = 320 + r * 44;
            const colors = ["#c98a7a", "#d9a441", "#722f3e", "#d99a86"];
            return (
              <g key={r}>
                <rect x={30 - r * 6} y={y} width={340 + r * 12} height="20" rx="6" fill="#8d5a3b" />
                <rect x={30 - r * 6} y={y} width={340 + r * 12} height="7" rx="3" fill="#6b4129" />
                {Array.from({ length: 9 + r }).map((_, i) => {
                  const x = 46 - r * 6 + i * (36 - r * 0.8);
                  return (
                    <g key={i}>
                      <line x1={x} y1={y} x2={x} y2={y - 16} stroke="#59623f" strokeWidth="2" />
                      <motion.circle
                        cx={x} cy={y - 18} r={5 + ((i + r) % 3)}
                        fill={colors[(i + r) % colors.length]}
                        animate={still ? undefined : { scale: [1, 1.15, 1] }}
                        transition={loop(4, ((i + r) % 5) * 0.6)}
                        style={{ transformOrigin: `${x}px ${y - 18}px` }}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
          {/* watering can */}
          <g fill="#b5843c" transform="translate(300 140)">
            <rect width="44" height="34" rx="6" />
            <path d="M44 8 l30 -20 l4 6 l-28 24z" />
            <path d="M6 0 a16 16 0 0 1 32 0" fill="none" stroke="#b5843c" strokeWidth="4" />
          </g>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={378 + i * 6} cy={128 + i * 9} r="2" fill="#9aa68c" />
          ))}
        </g>
      )}

      {motif === "dune" && (
        <g>
          <defs>
            <linearGradient id="dn-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4e4cc" />
              <stop offset="1" stopColor="#ecd2b0" />
            </linearGradient>
          </defs>
          <rect width="400" height="500" fill="url(#dn-sky)" />
          {/* sound (Dolores): rings that ripple outwards */}
          {[0, 1, 2, 3].map((i) => (
            <motion.circle
              key={i} cx="300" cy="120" r={30 + i * 26} fill="none" stroke="#8f9773" strokeWidth="2"
              animate={still ? undefined : { opacity: [0.65, 0.15, 0.65], scale: [1, 1.06, 1] }}
              transition={loop(4.5, i * 0.5)}
              style={{ transformOrigin: "300px 120px" }}
              opacity={0.5 - i * 0.08}
            />
          ))}
          <circle cx="300" cy="120" r="14" fill="#8f9773" opacity="0.6" />
          {/* dunes */}
          <path d="M0 300 C90 230 170 250 240 280 C300 305 350 260 400 250 V500 H0Z" fill="#dcb88a" />
          <path d="M0 370 C80 320 170 330 250 360 C320 386 360 350 400 340 V500 H0Z" fill="#cfa274" />
          <path d="M0 440 C120 400 230 420 400 400 V500 H0Z" fill="#c08a5c" />
          {/* sand ripples (Bruno) */}
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M${-10 + i * 8} ${392 + i * 18} C 90 ${370 + i * 18} 200 ${384 + i * 18} 410 ${362 + i * 18}`}
              fill="none" stroke="#a8764b" strokeOpacity="0.55" strokeWidth="1.6"
            />
          ))}
          {/* a stack of stones (Luisa): balance and inner strength */}
          <g transform="translate(96 252)">
            <ellipse cx="0" cy="40" rx="34" ry="13" fill="#7a5a48" />
            <ellipse cx="2" cy="20" rx="26" ry="11" fill="#9b7560" />
            <ellipse cx="-1" cy="3" rx="18" ry="9" fill="#b38e76" />
            <ellipse cx="1" cy="-11" rx="11" ry="7" fill="#c9a891" />
          </g>
        </g>
      )}
    </svg>
  );
}

/** Small marks for The Dune's three influences: strength, sound, sand. */
export function InfluenceMark({ idea, color }: { idea: string; color: string }) {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110" aria-hidden>
      <circle cx="24" cy="24" r="23" fill={`${color}1f`} />
      {idea === "Strength" && (
        <g fill={color}>
          <ellipse cx="24" cy="33" rx="12" ry="4.5" />
          <ellipse cx="24" cy="25" rx="9" ry="4" opacity="0.85" />
          <ellipse cx="24" cy="18" rx="6" ry="3.2" opacity="0.7" />
        </g>
      )}
      {idea === "Sound" && (
        <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <circle cx="17" cy="24" r="3" fill={color} />
          <path d="M23 17 a10 10 0 0 1 0 14" />
          <path d="M28 13 a15 15 0 0 1 0 22" opacity="0.7" />
          <path d="M33 9 a20 20 0 0 1 0 30" opacity="0.45" />
        </g>
      )}
      {idea === "Sand" && (
        <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d="M9 19 c5 -4 10 4 15 0 s10 4 15 0" />
          <path d="M9 26 c5 -4 10 4 15 0 s10 4 15 0" opacity="0.75" />
          <path d="M9 33 c5 -4 10 4 15 0 s10 4 15 0" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}
