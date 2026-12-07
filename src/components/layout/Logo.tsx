/** Wordmark: an arched doorway holding a candle flame — the Casita's heart. */
export function LogoMark({ className = "h-7 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 30" className={className} aria-hidden fill="none">
      <path d="M2 29V12a10 10 0 0 1 20 0v17" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 13c2.2 2.6 2.6 4.6 1.6 6.2a1.9 1.9 0 0 1-3.2 0c-1-1.6-.6-3.6 1.6-6.2Z" fill="var(--color-candle)" />
      <path d="M10 24h4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-serif text-[1.35rem] leading-none tracking-[0.28em]">CASITA</span>
    </span>
  );
}
