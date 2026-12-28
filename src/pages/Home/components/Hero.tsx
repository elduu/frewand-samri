import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { usePrefs } from "@/hooks/usePrefs";
import { paths } from "@/routes/paths";

export function Hero() {
  const { t } = usePrefs();

  const scrollToNext = () =>
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section aria-label="Welcome" className="relative min-h-[100dvh] overflow-hidden">
      <img
        src={images.hero}
        alt=""
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-x-0 top-0 h-[108%] sm:h-full w-full object-cover object-[50%_62%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/5 via-60% to-cream/80 sm:from-cream/70 sm:via-cream/35 sm:to-cream/95 lg:bg-gradient-to-l lg:from-cream/90 lg:via-cream/45 lg:to-transparent lg:to-75%" />

      {/* Floating decorative leaves */}
      <svg
        className="absolute top-24 left-6 w-20 text-sage/60 animate-float"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M50 5C30 25 20 50 25 80c20-10 35-30 25-75Z" />
      </svg>
      <svg
        className="absolute bottom-32 right-6 w-24 text-sage/50 animate-float [animation-delay:2s]"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M50 95C70 75 80 50 75 20c-20 10-35 30-25 75Z" />
      </svg>

      <div className="relative z-10 mx-auto lg:mr-0 max-w-4xl lg:w-[58%] lg:max-w-none px-5 sm:px-6 pt-20 pb-6 sm:pt-28 sm:pb-16 min-h-[100dvh] flex flex-col items-center justify-start lg:justify-center text-center">
        <p className="text-[11px] tracking-[0.45em] uppercase text-sage-deep/80 mb-4 sm:mb-6">
          {t("hero.kicker")}
        </p>

        <h1 className="font-display text-sage-deep leading-[0.95]">
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl">
            {t("name.groom")}
          </span>
          <span className="block font-script text-gold text-5xl sm:text-6xl md:text-7xl my-1 sm:my-3">
            {t("name.and")}
          </span>
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl">
            {t("name.bride")}
          </span>
        </h1>

        <div className="mt-5 sm:mt-10 flex items-center gap-3 sm:gap-4 text-sage-deep/80">
          <span className="h-px w-6 sm:w-12 bg-gold" />
          <span className="text-xs tracking-[0.16em] sm:tracking-[0.35em] uppercase whitespace-nowrap">
            {t("date.full")}
          </span>
          <span className="h-px w-6 sm:w-12 bg-gold" />
        </div>

        {/* <p className="mt-3 sm:mt-6 max-w-md text-sage-deep/85 sm:text-sage-deep/70 italic font-display text-lg">
          {t("hero.tagline")}
        </p> */}

        <div className="mt-auto lg:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-[208px] sm:w-auto sm:max-w-none">
          <Link to={paths.rsvp} className={buttonStyles("solid")}>
            {t("hero.rsvp")}
          </Link>
          {/* <Link
            to={paths.story}
            className={buttonStyles("outline", "md", "bg-cream/60 sm:bg-transparent")}
          >
            {t("hero.details")}
          </Link> */}
        </div>

        <button
          onClick={scrollToNext}
          className="hidden [@media(min-width:1024px)_and_(min-height:900px)]:block absolute bottom-8 left-1/2 -translate-x-1/2 text-sage-deep/60 text-xs tracking-[0.3em] uppercase"
        >
          <span className="block mb-2">{t("hero.scroll")}</span>
          <span className="block w-px h-10 mx-auto bg-sage-deep/40" />
        </button>
      </div>
    </section>
  );
}
