"use client";

import { useEffect, useState } from "react";

/** Sticky in-page index with scroll-spy for long case-study pages. */
export function SectionIndex({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-28 hidden lg:block">
      <p className="eyebrow mb-5 text-earth/45">On this page</p>
      <ol className="space-y-1 border-l border-ink/15">
        {items.map((it, i) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px flex items-baseline gap-3 border-l py-1.5 pl-4 text-sm transition-all duration-300 ${
                  on ? "border-terracotta text-ink" : "border-transparent text-earth/50 hover:text-ink"
                }`}
              >
                <span className="font-serif text-xs italic text-burgundy/80">{String(i + 1).padStart(2, "0")}</span>
                {it.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
