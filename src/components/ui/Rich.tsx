import { Fragment } from "react";

/**
 * Renders copy, styling any [bracketed] segment as placeholder text.
 * Once the brackets are replaced with real content, it renders plainly.
 */
export function Rich({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <span key={i} className="tbc" title="Placeholder — replace in /src/content">
            {p.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </span>
  );
}

export const isPlaceholder = (s: string) => /^\[.*\]$/.test(s.trim());
