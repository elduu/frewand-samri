type Variant = "solid" | "outline" | "outline-gold";
type Size = "md" | "sm";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 text-[11px] uppercase transition-colors disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid: "bg-sage-deep text-cream hover:bg-gold hover:text-sage-deep",
  outline: "border border-sage-deep/60 text-sage-deep hover:bg-sage-deep hover:text-cream",
  "outline-gold": "border border-gold text-gold hover:bg-gold hover:text-cream",
};

const sizes: Record<Size, string> = {
  md: "px-8 py-3.5 tracking-[0.3em]",
  sm: "px-5 py-3 tracking-[0.3em]",
};

/** Class string shared by every button-looking <button>, <a> and <Link>. */
export function buttonStyles(variant: Variant = "solid", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}
