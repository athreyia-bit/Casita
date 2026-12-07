/** Slow, endless band of words — the values the project is built on. */
export function Marquee({ words, className = "" }: { words: string[]; className?: string }) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden border-y border-ink/10 py-5 md:py-7 ${className}`} aria-label={words.join(", ")}>
      <div className="animate-marquee flex w-max items-center" aria-hidden>
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className={`px-6 font-serif text-[clamp(2rem,5vw,4.5rem)] leading-none md:px-10 ${i % 2 ? "serif-italic text-burgundy" : ""}`}>
                  {w}
                </span>
                <svg viewBox="0 0 10 16" className="h-5 w-3 shrink-0 md:h-7 md:w-4" aria-hidden>
                  <path d="M5 0c3.4 4 4 7.2 2.5 9.6a2.9 2.9 0 0 1-5 0C1 7.2 1.6 4 5 0Z" fill="var(--color-candle)" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
