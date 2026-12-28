import { images } from "@/assets/images";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";

export function QuoteBanner() {
  const { t } = usePrefs();
  return (
    <section
      aria-label="Quote"
      className="relative min-h-[50vh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden"
    >
      <img
        src={images.quote}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-[50%_40%]"
      />
      <div className="absolute inset-0 bg-sage-deep/60" />
      <Reveal className="relative max-w-3xl mx-auto px-6 py-16 sm:py-24 text-center text-cream">
        <span className="font-script text-7xl text-gold leading-none">“</span>
        <blockquote className="font-display italic text-2xl sm:text-4xl leading-snug">
          {t("quote.text")}
        </blockquote>
        <p className="mt-6 text-[11px] tracking-[0.4em] uppercase text-gold">{t("quote.ref")}</p>
      </Reveal>
    </section>
  );
}
