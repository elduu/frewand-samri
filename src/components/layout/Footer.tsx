import { Heart, Instagram, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { wedding } from "@/config/wedding";
import { usePrefs } from "@/hooks/usePrefs";
import { navItems } from "@/routes/paths";

const socialLink =
  "w-11 h-11 flex items-center justify-center border border-cream/30 rounded-full hover:bg-gold hover:text-sage-deep hover:border-gold transition-colors";

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="bg-sage-deep text-cream pt-14 sm:pt-20 pb-28 sm:pb-10 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-script text-4xl min-[360px]:text-5xl sm:text-6xl text-gold">
          {t("name.groom")} {t("name.and")} {t("name.bride")}
        </p>
        <p className="mt-3 text-xs tracking-[0.18em] sm:tracking-[0.4em] leading-relaxed uppercase text-cream/70">
          {t("date.full")} · {t("venue.area")}
        </p>

        {(wedding.instagramUrl || wedding.contactEmail) && (
          <div className="mt-8 flex justify-center gap-5">
            {wedding.instagramUrl && (
              <a href={wedding.instagramUrl} aria-label="Instagram" className={socialLink}>
                <Instagram size={16} />
              </a>
            )}
            {wedding.contactEmail && (
              <a href={`mailto:${wedding.contactEmail}`} aria-label="Email" className={socialLink}>
                <Mail size={16} />
              </a>
            )}
          </div>
        )}

        <nav aria-label="Footer">
          <ul className="mt-8 sm:mt-10 mx-auto max-w-sm sm:max-w-none grid grid-cols-2 min-[380px]:grid-cols-3 sm:flex sm:flex-wrap justify-center gap-x-3 sm:gap-x-6 text-[11px] tracking-[0.14em] sm:tracking-[0.3em] uppercase text-cream/70">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="flex min-h-11 items-center justify-center hover:text-gold transition-colors"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-12 text-[11px] tracking-[0.12em] sm:tracking-[0.3em] uppercase text-cream/50 flex items-center justify-center gap-2">
          {t("footer.made")} <Heart size={12} className="text-gold" fill="currentColor" /> ·{" "}
          {wedding.hashtag}
        </p>
        <p className="mt-3 text-[11px] tracking-[0.25em] uppercase text-cream/40">
          © 2027 {wedding.groom} & {wedding.bride}
        </p>
      </div>
    </footer>
  );
}
