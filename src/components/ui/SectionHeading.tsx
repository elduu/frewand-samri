import type { ReactNode } from "react";
import { Ornament } from "./Ornament";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  kicker: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Use "dark" on `Section tone="dark"` backgrounds. */
  tone?: "light" | "dark";
}

export function SectionHeading({
  kicker,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <Reveal className="text-center">
      <p className="text-[11px] tracking-[0.4em] uppercase text-gold">{kicker}</p>
      <h2 className={`mt-3 text-4xl sm:text-5xl ${dark ? "" : "text-sage-deep"}`}>{title}</h2>
      <Ornament className="mt-6" />
      {description && (
        <p className={`mt-6 max-w-xl mx-auto ${dark ? "text-cream/70" : "text-sage-deep/70"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
