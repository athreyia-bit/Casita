import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Rich } from "./Rich";

type Props = {
  number?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "split";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Numbered editorial section header: index number + eyebrow on a
 * hairline, a large serif title and an optional intro paragraph.
 */
export function SectionHeading({ number, eyebrow, title, intro, align = "split", tone = "light", className = "" }: Props) {
  const muted = tone === "dark" ? "text-paper/60" : "text-earth/60";
  const rule = tone === "dark" ? "border-paper/20" : "border-ink/15";
  return (
    <header className={className}>
      <Reveal className={`mb-8 flex items-center gap-4 border-t pt-4 md:mb-12 ${rule}`}>
        {number && <span className="font-serif text-sm italic text-burgundy">{number}</span>}
        <span className={`eyebrow ${muted}`}>{eyebrow}</span>
      </Reveal>
      <div className={align === "split" ? "grid gap-8 md:grid-cols-12 md:gap-10" : ""}>
        <RevealText
          text={title}
          className={`text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[0.98] ${align === "split" ? "md:col-span-7" : "max-w-5xl"}`}
        />
        {intro && (
          <Reveal delay={0.2} className={align === "split" ? "md:col-span-4 md:col-start-9 md:self-end" : "mt-8 max-w-xl"}>
            <p className={`text-[15px] leading-relaxed md:text-base ${tone === "dark" ? "text-paper/75" : "text-earth/80"}`}>
              <Rich text={intro} />
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
