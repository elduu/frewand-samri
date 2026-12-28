import { usePrefs } from "@/hooks/usePrefs";

const link = "inline-flex min-h-11 items-center text-gold hover:text-cream transition-colors";

export function Footer() {
  const { t, lang } = usePrefs();
  return (
    <footer className="bg-sage-deep text-cream px-16 py-6 text-center">
      <p className="font-script text-3xl text-gold">
        {t("name.groom")} {t("name.and")} {t("name.bride")}
      </p>
      <p className="mt-2 flex flex-col sm:flex-row items-center justify-center sm:gap-3 text-sm text-cream/70">
        <span>
          {lang === "am" ? "የተሠራው በ" : "Made by"}{" "}
          <a
            href="https://inviteyours.com"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            inviteyours.com
          </a>
        </span>
        <a href="tel:+251909571370" className={link}>
          0909571370
        </a>
      </p>
    </footer>
  );
}