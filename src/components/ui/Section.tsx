import type { ReactNode } from "react";

type Tone = "plain" | "paper" | "dark";
type Width = "3xl" | "5xl" | "6xl" | "7xl";

const tones: Record<Tone, string> = {
  plain: "",
  paper: "bg-paper paper-grain",
  dark: "bg-sage-deep text-cream",
};

const widths: Record<Width, string> = {
  "3xl": "max-w-3xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
};

interface SectionProps {
  id?: string;
  tone?: Tone;
  width?: Width;
  className?: string;
  children: ReactNode;
}

/** Standard page band: vertical rhythm, background tone and a centred content column. */
export function Section({
  id,
  tone = "plain",
  width = "6xl",
  className = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`pt-20 pb-14 sm:py-32 overflow-hidden ${tones[tone]} ${className}`}>
      <div className={`mx-auto px-5 sm:px-6 ${widths[width]}`}>{children}</div>
    </section>
  );
}
