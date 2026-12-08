"use client";

import { X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import type { AdjacencyMatrixData, MatrixRelation, MatrixRoom } from "@/content/types";

type Pair = readonly [number, number]; // row index < column index, as on the sheet

const FLOOR_TEXT: Record<MatrixRoom["floor"], string> = {
  GF: "text-burgundy",
  FF: "text-moss",
};
const ORDER: Exclude<MatrixRelation, "neutral">[] = ["essential", "desirable", "apart"];
const SHORT: Record<MatrixRelation, string> = {
  essential: "Essential",
  desirable: "Desirable",
  neutral: "Neutral",
  apart: "Keep apart",
};

/** The four symbols from the sheet: filled circle, hollow circle, empty cell, cross. */
export function RelationMark({ rel, legend = false }: { rel: MatrixRelation; legend?: boolean }) {
  const size = "h-3 w-3 md:h-3.5 md:w-3.5";
  if (rel === "essential") return <span aria-hidden className={`block shrink-0 rounded-full bg-terracotta ${size}`} />;
  if (rel === "desirable")
    return <span aria-hidden className={`block shrink-0 rounded-full border-[2.5px] border-terracotta ${size}`} />;
  if (rel === "apart")
    return (
      <svg aria-hidden viewBox="0 0 12 12" className={`block shrink-0 text-ink ${size}`}>
        <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  return legend ? <span aria-hidden className={`block shrink-0 border border-ink/30 bg-paper ${size}`} /> : null;
}

/**
 * Interactive version of the student's adjacency matrix sheet. Layout,
 * order, symbols, legend and notes follow the sheet exactly; all data
 * comes from `adjacencyMatrix` in src/content/planning.ts.
 *
 * Hover (or tap) a cell to read one relationship; hover a room to trace
 * its row and column; select a room (its name, its letter or its key
 * entry) to list everything it connects to.
 */
export function AdjacencyMatrix({ data }: { data: AdjacencyMatrixData }) {
  const { rooms, floors, legend } = data;
  const n = rooms.length;

  const relOf = useMemo(() => {
    return (a: number, b: number): MatrixRelation => {
      if (a === b) return "neutral";
      const [i, j] = a < b ? [a, b] : [b, a];
      return data.relations[rooms[i].code + rooms[j].code] ?? "neutral";
    };
  }, [data.relations, rooms]);

  const [hoverRoom, setHoverRoom] = useState<number | null>(null);
  const [hoverPair, setHoverPair] = useState<Pair | null>(null);
  const [pinnedPair, setPinnedPair] = useState<Pair | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  // Whatever the visitor is pointing at wins; otherwise the last tap/selection.
  const pair = hoverPair ?? (hoverRoom === null ? pinnedPair : null);
  const room = pair ? null : (hoverRoom ?? selected);
  const focusing = pair !== null || room !== null;

  const select = (i: number) => {
    setPinnedPair(null);
    setSelected((s) => (s === i ? null : i));
  };
  const clear = () => {
    setSelected(null);
    setPinnedPair(null);
  };

  const label = (i: number) => `${rooms[i].code} ${rooms[i].name}`;
  const floorOf = (i: number) => floors.find((f) => f.id === rooms[i].floor)!;

  /** How strongly a room label should read under the current focus. */
  const labelTone = (i: number) => {
    if (pair) return i === pair[0] || i === pair[1] ? "active" : "dim";
    if (room !== null) return i === room ? "active" : relOf(room, i) !== "neutral" ? "related" : "dim";
    return "idle";
  };
  const toneClass = {
    active: "text-burgundy",
    related: "text-ink",
    dim: "text-earth/35",
    idle: "text-earth/80",
  } as const;

  const roomHandlers = (i: number) => ({
    onPointerEnter: () => setHoverRoom(i),
    onPointerLeave: () => setHoverRoom(null),
    onFocus: () => setHoverRoom(i),
    onBlur: () => setHoverRoom(null),
    onClick: () => select(i),
    "aria-pressed": selected === i,
  });

  // ---- readout line under the matrix
  let readout: ReactNode;
  if (pair) {
    const rel = relOf(pair[0], pair[1]);
    readout = (
      <>
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
          <RelationMark rel={rel} legend />
        </span>
        <span>
          <strong className="font-medium text-ink">{label(pair[0])}</strong>
          <span className="mx-1.5 text-earth/50">↔</span>
          <strong className="font-medium text-ink">{label(pair[1])}</strong>
          <span className="mx-1.5 text-earth/50">—</span>
          {legend[rel]}
        </span>
      </>
    );
  } else if (room !== null) {
    const counts = ORDER.map((r) => `${rooms.filter((_, k) => relOf(room, k) === r).length} ${SHORT[r].toLowerCase()}`);
    readout = (
      <span>
        <strong className="font-medium text-ink">{label(room)}</strong>
        <span className="mx-1.5 text-earth/50">·</span>
        {floorOf(room).label}
        <span className="mx-1.5 text-earth/50">—</span>
        {counts.join(" · ")}
      </span>
    );
  } else {
    readout = (
      <span className="text-earth/60">
        Hover over or tap a cell to read a relationship. Select a room to trace all of its connections.
      </span>
    );
  }

  const panel = (
    <RoomPanel data={data} index={selected} relOf={relOf} onPick={select} onClear={clear} onHover={setHoverRoom} />
  );
  const ffStart = rooms.findIndex((r) => r.floor === "FF");

  return (
    <div className="border border-ink/10 bg-paper p-5 md:p-8 xl:p-10">
      <div className="grid gap-10 xl:grid-cols-[auto_minmax(0,1fr)] xl:gap-12">
        {/* ---------------- matrix ---------------- */}
        <div className="min-w-0">
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            <div
              role="group"
              aria-label="CASITA adjacency matrix"
              className="relative grid w-max [--cell:30px] [--label:124px] md:[--cell:36px] md:[--label:170px]"
              style={{
                gridTemplateColumns: `var(--label) repeat(${n}, var(--cell))`,
                gridTemplateRows: `auto auto repeat(${n}, var(--cell))`,
              }}
              onPointerLeave={() => {
                setHoverPair(null);
                setHoverRoom(null);
              }}
            >
              {/* sticky corner so scrolled columns slide under the labels */}
              <div className="sticky left-0 z-20 bg-paper" style={{ gridColumn: 1, gridRow: "1 / 3" }} />

              {/* floor bands */}
              {floors.map((f) => {
                const first = rooms.findIndex((r) => r.floor === f.id);
                const count = rooms.filter((r) => r.floor === f.id).length;
                return (
                  <p
                    key={f.id}
                    className={`pb-3 pl-2 text-[10px] font-semibold uppercase tracking-[0.18em] md:text-[11px] ${FLOOR_TEXT[f.id]}`}
                    style={{
                      gridColumn: `${first + 2} / span ${count}`,
                      gridRow: 1,
                    }}
                  >
                    {f.label} · {f.range}
                  </p>
                );
              })}

              {/* column letters */}
              {rooms.map((r, j) => (
                <button
                  key={`col-${r.code}`}
                  type="button"
                  {...roomHandlers(j)}
                  aria-label={`Select ${r.name}`}
                  className={`pb-2 text-center text-[12px] font-semibold transition-colors duration-200 md:text-[13px] ${toneClass[labelTone(j)]}`}
                  style={{ gridColumn: j + 2, gridRow: 2 }}
                >
                  {r.code}
                </button>
              ))}

              {/* row labels */}
              {rooms.map((r, i) => (
                <button
                  key={`row-${r.code}`}
                  type="button"
                  {...roomHandlers(i)}
                  aria-label={`Select ${r.name}`}
                  className={`sticky left-0 z-10 flex min-w-0 items-center justify-end gap-2 bg-paper pr-3 text-right text-[11.5px] transition-colors duration-200 md:pr-4 md:text-[13px] ${toneClass[labelTone(i)]} ${selected === i ? "font-semibold" : ""}`}
                  style={{ gridColumn: 1, gridRow: i + 3 }}
                >
                  <span className={`font-semibold ${labelTone(i) === "dim" ? "" : FLOOR_TEXT[r.floor]}`}>{r.code}</span>
                  <span className="truncate">{r.name}</span>
                </button>
              ))}

              {/* cells: upper triangle only, as on the sheet */}
              {rooms.flatMap((_, i) =>
                rooms.slice(i + 1).map((__, k) => {
                  const j = i + 1 + k;
                  const rel = relOf(i, j);
                  const target = !!pair && pair[0] === i && pair[1] === j;
                  const inFocus = pair
                    ? i === pair[0] || j === pair[1]
                    : room !== null
                      ? i === room || j === room
                      : false;
                  return (
                    <div
                      key={`${i}-${j}`}
                      role="img"
                      aria-label={`${label(i)} and ${label(j)}: ${SHORT[rel]}`}
                      onPointerEnter={() => setHoverPair([i, j])}
                      onPointerLeave={() => setHoverPair(null)}
                      onClick={() => setPinnedPair([i, j])}
                      className={`flex cursor-pointer items-center justify-center border-b border-r border-ink/15 transition-[background-color] duration-200 ${j === i + 1 ? "border-l" : ""} ${i === 0 ? "border-t" : ""} ${target ? "bg-terracotta/25" : inFocus ? "bg-terracotta/10" : "hover:bg-terracotta/10"}`}
                      style={{ gridColumn: j + 2, gridRow: i + 3 }}
                    >
                      <span
                        className={`transition-[opacity,transform] duration-200 ${focusing && !inFocus ? "opacity-25" : "opacity-100"} ${target ? "scale-125" : ""}`}
                      >
                        <RelationMark rel={rel} />
                      </span>
                    </div>
                  );
                }),
              )}

              {/* ground / first floor divider, as drawn on the sheet */}
              <div
                aria-hidden
                className="pointer-events-none z-[5] -ml-px border-l border-earth/45"
                style={{
                  gridColumn: `${ffStart + 2} / ${ffStart + 3}`,
                  gridRow: `3 / ${n + 3}`,
                }}
              />

              {/* room panel, set in the empty lower-left triangle from row J down (tablet and up) */}
              <div
                className="z-[6] hidden pb-0 pl-1 pr-8 pt-3 md:block"
                style={{
                  gridColumn: `2 / ${ffStart + 2}`,
                  gridRow: `${ffStart + 2} / ${n + 3}`,
                }}
              >
                {panel}
              </div>
            </div>
          </div>

          <p
            aria-live="polite"
            className="mt-5 flex min-h-[2.75rem] items-start gap-3 border-t border-ink/10 pt-4 text-[13px] leading-relaxed text-earth/85"
          >
            {readout}
          </p>

          {/* room panel below the matrix on phones */}
          <div className="mt-4 md:hidden">{panel}</div>
        </div>

        {/* ---------------- key, legend, notes ---------------- */}
        <aside className="grid content-start gap-10 sm:grid-cols-2 xl:grid-cols-1 xl:border-l xl:border-ink/10 xl:pl-10">
          <section>
            <h4 className="eyebrow text-ink">Space key</h4>
            {floors.map((f) => (
              <div key={f.id} className="mt-5">
                <p className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${FLOOR_TEXT[f.id]}`}>
                  {f.label}
                </p>
                <ul className="mt-2 space-y-0.5">
                  {rooms.map((r, i) => {
                    if (r.floor !== f.id) return null;
                    const tone = labelTone(i);
                    const rel = room !== null && i !== room ? relOf(room, i) : null;
                    return (
                      <li key={r.code}>
                        <button
                          type="button"
                          {...roomHandlers(i)}
                          className={`flex w-full items-center gap-3 py-0.5 text-left text-[13px] transition-colors duration-200 ${toneClass[tone]}`}
                        >
                          <span className={`w-4 font-semibold ${tone === "dim" ? "" : FLOOR_TEXT[r.floor]}`}>
                            {r.code}
                          </span>
                          <span className={selected === i ? "font-semibold" : ""}>{r.name}</span>
                          <span className="ml-auto flex h-4 w-4 items-center justify-center">
                            {rel && <RelationMark rel={rel} />}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>

          <div className="space-y-10">
            <section>
              <h4 className="eyebrow text-ink">Adjacency legend</h4>
              <ul className="mt-4 space-y-2.5">
                {(["essential", "desirable", "neutral", "apart"] as const).map((r) => (
                  <li key={r} className="flex items-center gap-3 text-[13px] text-earth/85">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                      <RelationMark rel={r} legend />
                    </span>
                    {legend[r]}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="eyebrow text-ink">Design notes</h4>
              <ul className="mt-4 space-y-2 text-[13px] leading-relaxed text-earth/85">
                {data.notes.map((note) => (
                  <li key={note} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-terracotta" />
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </aside>
      </div>

      <p className="mt-10 border-t border-ink/15 pt-4 text-[11.5px] leading-relaxed text-earth/60">{data.footnote}</p>
    </div>
  );
}

/** Selected-room summary: floor plus every non-neutral relationship from the sheet. */
function RoomPanel({
  data,
  index,
  relOf,
  onPick,
  onClear,
  onHover,
}: {
  data: AdjacencyMatrixData;
  index: number | null;
  relOf: (a: number, b: number) => MatrixRelation;
  onPick: (i: number) => void;
  onClear: () => void;
  onHover: (i: number | null) => void;
}) {
  const { rooms, floors } = data;
  if (index === null) {
    return (
      <div className="flex h-full flex-col justify-end border border-dashed border-ink/20 bg-paper/80 p-4 text-[12.5px] leading-relaxed text-earth/70">
        <p className="eyebrow text-burgundy">Select a room</p>
        <p className="mt-2">
          Tap a room&rsquo;s name, its letter or its entry in the space key to see its floor and every adjacency
          recorded on the sheet.
        </p>
      </div>
    );
  }
  const r = rooms[index];
  const floor = floors.find((f) => f.id === r.floor)!;
  const others = rooms.map((_, k) => k).filter((k) => k !== index);
  const neutral = others.filter((k) => relOf(index, k) === "neutral").length;

  return (
    <div className="h-full overflow-y-auto border border-ink/15 bg-paper p-3.5 shadow-[0_10px_30px_-20px_rgb(43_27_24/0.45)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${FLOOR_TEXT[r.floor]}`}>
            {floor.label} · {floor.range}
          </p>
          <h4 className="mt-1 font-serif text-xl leading-tight">
            <span className={`mr-2 ${FLOOR_TEXT[r.floor]}`}>{r.code}</span>
            {r.name}
          </h4>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear selection"
          className="mt-1 text-earth/50 transition hover:text-burgundy"
        >
          <X size={16} />
        </button>
      </div>
      <dl className="mt-2 space-y-2 text-[12.5px]">
        {ORDER.map((rel) => {
          const list = others.filter((k) => relOf(index, k) === rel);
          return (
            <div key={rel}>
              <dt className="flex items-center gap-2 font-medium text-ink">
                <span className="flex h-4 w-4 items-center justify-center">
                  <RelationMark rel={rel} />
                </span>
                {SHORT[rel]}
              </dt>
              <dd className="mt-0.5 pl-6 leading-relaxed text-earth/80">
                {list.length === 0
                  ? "None"
                  : list.map((k, m) => (
                      <span key={k}>
                        <button
                          type="button"
                          onClick={() => onPick(k)}
                          onPointerEnter={() => onHover(k)}
                          onPointerLeave={() => onHover(null)}
                          className="underline decoration-ink/20 underline-offset-2 transition hover:text-burgundy hover:decoration-burgundy"
                        >
                          {rooms[k].code} {rooms[k].name}
                        </button>
                        {m < list.length - 1 && <span className="text-earth/40"> · </span>}
                      </span>
                    ))}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-2 text-[11.5px] text-earth/55">Neutral with the other {neutral} spaces.</p>
    </div>
  );
}
