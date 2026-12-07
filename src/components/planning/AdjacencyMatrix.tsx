"use client";

import { useMemo, useState } from "react";
import type { Adjacency, Space } from "@/content/types";
import { Rich } from "@/components/ui/Rich";

const plain = (s: string) => s.replace(/[[\]]/g, "");
const LABEL: Record<number, string> = { 2: "Essential", 1: "Desirable", 0: "Neutral", [-1]: "Keep apart" };

function Mark({ w }: { w: number }) {
  if (w === 2) return <span className="block h-3.5 w-3.5 rounded-full bg-terracotta" />;
  if (w === 1) return <span className="block h-3.5 w-3.5 rounded-full border-2 border-terracotta" />;
  if (w === -1)
    return (
      <svg viewBox="0 0 12 12" className="h-3 w-3 text-ink">
        <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  return <span className="block h-1 w-1 rounded-full bg-ink/15" />;
}

/**
 * Interactive adjacency matrix built from data in /src/content/planning.ts.
 * Hover a cell to read the relationship; select a space to trace all of
 * its connections.
 */
export function AdjacencyMatrix({ spaces, adjacencies, zoneColors }: { spaces: Space[]; adjacencies: Adjacency[]; zoneColors: Record<string, string> }) {
  const [focus, setFocus] = useState<string | null>(null);
  const [cell, setCell] = useState<[string, string] | null>(null);

  const weight = useMemo(() => {
    const m = new Map<string, number>();
    adjacencies.forEach(({ a, b, weight }) => {
      m.set(`${a}|${b}`, weight);
      m.set(`${b}|${a}`, weight);
    });
    return (a: string, b: string) => m.get(`${a}|${b}`) ?? 0;
  }, [adjacencies]);

  const name = (id: string) => spaces.find((s) => s.id === id)?.name ?? id;
  const related = focus
    ? spaces.filter((s) => s.id !== focus && weight(focus, s.id) !== 0).sort((x, y) => weight(focus, y.id) - weight(focus, x.id))
    : [];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="no-scrollbar overflow-x-auto lg:col-span-8">
        <table className="w-full min-w-[560px] border-collapse text-sm" onMouseLeave={() => setCell(null)}>
          <caption className="sr-only">Adjacency matrix between spaces</caption>
          <thead>
            <tr>
              <th className="w-44" />
              {spaces.map((s) => (
                <th key={s.id} scope="col" className={`h-10 w-11 pb-2 text-center font-serif text-base font-normal italic transition-colors ${focus === s.id || cell?.[1] === s.id ? "text-burgundy" : "text-earth/60"}`}>
                  {s.id.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spaces.map((row) => (
              <tr key={row.id}>
                <th scope="row" className="pr-3 text-left font-normal">
                  <button
                    onClick={() => setFocus(focus === row.id ? null : row.id)}
                    aria-pressed={focus === row.id}
                    className={`flex w-full items-center gap-2.5 py-1.5 text-left transition-colors ${focus === row.id ? "text-burgundy" : "hover:text-burgundy"}`}
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: zoneColors[row.zone] }} />
                    <span className="font-serif italic text-earth/50">{row.id.toUpperCase()}</span>
                    <Rich text={row.name} className="truncate" />
                  </button>
                </th>
                {spaces.map((col) => {
                  const same = row.id === col.id;
                  const w = same ? 0 : weight(row.id, col.id);
                  const lit = focus ? focus === row.id || focus === col.id : cell ? cell[0] === row.id || cell[1] === col.id : false;
                  return (
                    <td
                      key={col.id}
                      onMouseEnter={() => !same && setCell([row.id, col.id])}
                      className={`h-11 w-11 border border-ink/10 transition-colors duration-300 ${same ? "bg-ink/[0.06]" : lit ? "bg-candle/20" : ""}`}
                      aria-label={same ? undefined : `${plain(name(row.id))} to ${plain(name(col.id))}: ${LABEL[w]}`}
                    >
                      {!same && (
                        <span className="flex items-center justify-center">
                          <Mark w={w} />
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-earth/70">
          {[2, 1, 0, -1].map((w) => (
            <span key={w} className="flex items-center gap-2">
              <Mark w={w} /> {LABEL[w]}
            </span>
          ))}
          <span className="mx-2 hidden h-4 w-px bg-ink/15 sm:block" />
          {Object.entries(zoneColors).map(([z, c]) => (
            <span key={z} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} /> {z}
            </span>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-4" aria-live="polite">
        <div className="sticky top-28 bg-ivory p-6 md:p-8">
          {focus ? (
            <>
              <p className="eyebrow text-burgundy">Tracing</p>
              <p className="mt-2 font-serif text-3xl">
                <Rich text={name(focus)} />
              </p>
              <ul className="mt-6 divide-y divide-ink/10">
                {related.map((s) => (
                  <li key={s.id} className="flex items-center justify-between py-3 text-sm">
                    <span>
                      <Rich text={s.name} />
                    </span>
                    <span className="flex items-center gap-2 text-earth/70">
                      <Mark w={weight(focus, s.id)} /> {LABEL[weight(focus, s.id)]}
                    </span>
                  </li>
                ))}
                {related.length === 0 && <li className="py-3 text-sm text-earth/60">No defined relationships.</li>}
              </ul>
            </>
          ) : cell ? (
            <>
              <p className="eyebrow text-burgundy">Relationship</p>
              <p className="mt-3 font-serif text-2xl leading-snug">
                <Rich text={name(cell[0])} /> <span className="text-burgundy">↔</span> <Rich text={name(cell[1])} />
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm">
                <Mark w={weight(cell[0], cell[1])} /> {LABEL[weight(cell[0], cell[1])]}
              </p>
            </>
          ) : (
            <>
              <p className="eyebrow text-burgundy">How to read</p>
              <p className="mt-3 font-serif text-2xl leading-snug">Hover a cell to read a relationship, or select a space to trace its connections.</p>
              <p className="mt-4 text-sm text-earth/60">Edit spaces and weights in <code className="text-xs">src/content/planning.ts</code>.</p>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
