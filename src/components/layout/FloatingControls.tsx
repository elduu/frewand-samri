import { Moon, Music, Sun, VolumeX } from "lucide-react";
import { usePrefs } from "@/hooks/usePrefs";

const roundButton =
  "w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-cream/90 backdrop-blur border border-gold/50 text-sage-deep shadow-soft flex items-center justify-center hover:bg-gold hover:text-cream transition-colors";

/** Language, theme and music toggles pinned to the bottom-right corner. */
export function FloatingControls() {
  const { playing, toggleMusic, dark, toggleDark, lang, setLang, t } = usePrefs();
  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col gap-2 sm:gap-3">
      <button
        aria-label={t("ui.lang")}
        onClick={() => setLang(lang === "en" ? "am" : "en")}
        className={`${roundButton} text-xs font-medium`}
      >
        {lang === "en" ? "አማ" : "EN"}
      </button>
      <button aria-label={t("ui.theme")} onClick={toggleDark} className={roundButton}>
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <button
        aria-label={t("ui.music")}
        aria-pressed={playing}
        onClick={toggleMusic}
        className={`${roundButton} relative`}
      >
        {playing && (
          <span className="absolute inset-0 rounded-full border border-gold animate-pulse-ring" />
        )}
        {playing ? (
          <Music size={18} className="animate-spin [animation-duration:4s]" />
        ) : (
          <VolumeX size={18} />
        )}
      </button>
    </div>
  );
}
