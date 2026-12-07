import { bloomPath, cluster } from "./rng";

type Kind = "bougainvillea" | "banana" | "fern" | "sprig";

type Props = {
  kind?: Kind;
  className?: string;
  /** Mirror horizontally (for the opposite corner) */
  flip?: boolean;
  /** Gentle idle sway */
  sway?: boolean;
  seed?: number;
};

/**
 * Botanical decorations drawn in the same hand as the Casita house:
 * a bougainvillea branch, a banana leaf, a fern frond or a small sprig.
 * Place them in corners and margins; they are purely decorative.
 */
export function Botanical({ kind = "bougainvillea", className = "", flip = false, sway = true, seed = 3 }: Props) {
  const s = sway ? "sway-soft" : "";
  return (
    <svg viewBox="0 0 200 240" className={`pointer-events-none ${className}`} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      {kind === "bougainvillea" && (
        <g className={s} style={{ transformOrigin: "10px 10px", transformBox: "view-box" }}>
          <path d="M6 6 C 60 30 90 70 110 120 C 124 156 150 190 176 226" stroke="#4b5434" strokeWidth="2.2" fill="none" />
          <path d="M70 52 C 94 44 112 50 128 40 M104 112 C 80 120 64 136 46 140" stroke="#4b5434" strokeWidth="1.6" fill="none" />
          {[
            [40, 26, 30, 18, 26],
            [124, 44, 26, 18, 22],
            [104, 112, 30, 24, 30],
            [48, 140, 24, 18, 20],
            [152, 186, 26, 24, 24],
            [176, 226, 16, 14, 12],
          ].map(([cx, cy, rx, ry, n], k) =>
            cluster(cx, cy, rx, ry, n, seed + k * 17, 1.25).map((b, i) => (
              <path key={`${k}-${i}`} d={bloomPath(b)} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`} fill={b.c} />
            )),
          )}
        </g>
      )}
      {kind === "banana" && (
        <g className={s} style={{ transformOrigin: "100px 236px", transformBox: "view-box" }}>
          <path d="M100 236 C 170 170 160 60 100 4 C 40 60 30 170 100 236 Z" fill="#68734b" />
          <path d="M100 236 V6" stroke="#a3ab7f" strokeWidth="2" opacity="0.8" />
          <path
            d={Array.from({ length: 10 }, (_, k) => {
              const y = 210 - k * 20;
              return k % 2 ? `M100 ${y} L 150 ${y - 26}` : `M100 ${y} L 50 ${y - 26}`;
            }).join(" ")}
            stroke="#f2e8d9"
            strokeOpacity="0.4"
            strokeWidth="1.6"
          />
        </g>
      )}
      {kind === "fern" && (
        <g className={s} style={{ transformOrigin: "20px 236px", transformBox: "view-box" }}>
          <path d="M20 236 C 50 160 100 80 180 20" stroke="#4b5434" strokeWidth="2" fill="none" />
          {Array.from({ length: 16 }, (_, k) => {
            const t = (k + 1) / 17;
            const x = 20 + (180 - 20) * t + Math.sin(t * 3) * 6;
            const y = 236 - (236 - 20) * t;
            const len = 34 * (1 - t * 0.75);
            return (
              <g key={k} transform={`translate(${Math.round(x)} ${Math.round(y)}) rotate(${-40 + t * 10})`}>
                <path d={`M0 0 q ${len * 0.5} -8 ${len} -4`} stroke="#68734b" strokeWidth="5" strokeLinecap="round" fill="none" />
                <path d={`M0 0 q ${-len * 0.2} -${len * 0.6} ${len * 0.1} -${len}`} stroke="#7b8659" strokeWidth="5" strokeLinecap="round" fill="none" />
              </g>
            );
          })}
        </g>
      )}
      {kind === "sprig" && (
        <g className={s} style={{ transformOrigin: "100px 236px", transformBox: "view-box" }}>
          <path d="M100 236 C 96 180 104 120 100 40" stroke="#4b5434" strokeWidth="1.8" fill="none" />
          {Array.from({ length: 7 }, (_, k) => {
            const y = 200 - k * 24;
            const side = k % 2 ? 1 : -1;
            return <path key={k} d={`M100 ${y} q ${side * 30} -10 ${side * 40} -34 q ${side * -24} 4 ${side * -40} 34 Z`} fill={k % 3 ? "#68734b" : "#7b8659"} />;
          })}
          {cluster(100, 36, 16, 14, 14, seed, 1.2).map((b, i) => (
            <path key={i} d={bloomPath(b)} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`} fill={b.c} />
          ))}
        </g>
      )}
    </svg>
  );
}
