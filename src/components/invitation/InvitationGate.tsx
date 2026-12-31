import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Music } from "lucide-react";
import { introClip } from "@/assets/video";
import { wedding } from "@/config/wedding";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { usePrefs } from "@/hooks/usePrefs";
import { Floral } from "./Floral";
import { IntroClip } from "./IntroClip";

/**
 * film: the invitation text over the clip · card: the same text on paper, only if the clip cannot play
 * leaving: fading out · gone: the website is open
 */
type Stage = "film" | "card" | "leaving" | "gone";

const FADE_OUT = 1000;
const MUSIC_HINT = { en: "Tap for music", am: "ለሙዚቃ ይንኩ" };

/** The opening: the clip starts by itself, and the website opens when it ends. */
export function InvitationGate() {
  const { t, lang, playing: musicPlaying, playMusic } = usePrefs();
  const [stage, setStage] = useState<Stage>(introClip ? "film" : "card");
  const [revealed, setRevealed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const showCard = useCallback(() => setStage((s) => (s === "film" ? "card" : s)), []);
  const leave = useCallback(() => setStage((s) => (s === "gone" ? s : "leaving")), []);

  useLockBodyScroll(stage !== "gone");

  // The words appear a moment after the clip.
  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (stage !== "leaving") return;
    const timer = setTimeout(() => setStage("gone"), FADE_OUT);
    return () => clearTimeout(timer);
  }, [stage]);

  // Phones refuse sound until the guest touches the page, so the music starts with the first tap,
  // here or later on the website. After that, only the music button controls it.
  const musicStarted = useRef(false);
  useEffect(() => {
    if (musicPlaying) musicStarted.current = true;
    if (musicStarted.current) return;
    const start = (event: Event) => {
      // A touch on a button is followed by a click, which is handled then.
      const onControl = (event.target as Element).closest("button, a, input, textarea, label");
      if (event.type === "touchend" && onControl) return;
      playMusic();
      // In Low Power Mode an iPhone also holds the clip back until a tap.
      const video = videoRef.current;
      if (video?.paused && !video.ended) video.play().catch(() => {});
    };
    document.addEventListener("click", start);
    document.addEventListener("touchend", start);
    return () => {
      document.removeEventListener("click", start);
      document.removeEventListener("touchend", start);
    };
  }, [musicPlaying, playMusic]);

  if (stage === "gone") return null;

  // The words sit over the clip in ivory, or on the card in ink.
  const onFilm = introClip !== null && stage !== "card";
  const ink = onFilm ? "text-[#fffaf1] film-text" : "text-sage-deep";
  const accent = onFilm ? "text-[#ffe0a3] film-text" : "text-gold";

  return (
    <div
      role="dialog"
      aria-label={t("inv.kicker")}
      style={{ "--card-w": "min(94vw, 50dvh)" } as CSSProperties}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-paper paper-grain overflow-hidden transition-opacity duration-1000 ${
        stage === "leaving" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative w-[var(--card-w)] aspect-[9/16]">
        <div className="absolute inset-0 [@media(max-height:500px)]:[zoom:0.52] invite-card border border-gold/50 shadow-soft flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          {introClip && (
            <IntroClip
              src={introClip}
              videoRef={videoRef}
              playing={stage === "film"}
              finished={!onFilm}
              onEnded={leave}
              onDone={showCard}
            />
          )}
          <div className="absolute inset-3 border border-gold/40 pointer-events-none" />
          <div className="absolute inset-[18px] border border-gold/20 pointer-events-none" />
          <Floral className="absolute -top-2 -right-2 w-32 h-32 text-gold/55" />
          <Floral className="absolute -bottom-2 -left-2 w-32 h-32 text-gold/55 rotate-180" />
          <p
            className={`relative font-script text-6xl sm:text-7xl ${ink} transition-all duration-1000 ${revealed ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-sm"}`}
          >
            You're
          </p>
          <p
            className={`relative mt-4 font-display text-3xl sm:text-4xl tracking-[0.18em] uppercase ${accent} transition-all duration-1000 delay-300 ${revealed ? "opacity-100 blur-0" : "opacity-0 blur-sm"}`}
          >
            Cordially
          </p>
          <p
            className={`relative mt-4 font-display italic text-4xl sm:text-5xl ${ink} transition-all duration-1000 delay-700 ${revealed ? "opacity-100 translate-y-0 blur-0" : "opacity-0 -translate-y-4 blur-sm"}`}
          >
            invited
          </p>

          <div
            className={`relative mt-8 transition-all duration-1000 delay-1000 ${revealed ? "opacity-100" : "opacity-0"}`}
          >
            <p className={`font-script text-3xl transition-colors duration-1000 ${accent}`}>
              {wedding.groom} & {wedding.bride}
            </p>
            <p
              className={`mt-1 text-[11px] tracking-[0.3em] uppercase transition-colors duration-1000 ${onFilm ? ink : "text-sage-deep/70"}`}
            >
              {wedding.dateLabel}
            </p>
            <button
              onClick={leave}
              disabled={!revealed}
              className={`mt-6 min-h-11 [@media(max-height:500px)]:min-h-20 px-7 py-3 border text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${
                onFilm
                  ? "border-[#fffaf1]/80 bg-black/25 text-[#fffaf1] hover:bg-black/50"
                  : "border-sage-deep/50 text-sage-deep hover:bg-sage-deep hover:text-cream"
              }`}
            >
              {t("inv.open")}
            </button>
          </div>

          {/* Quiet note at the bottom edge; a tap anywhere starts the music */}
          <p
            aria-hidden="true"
            className={`absolute inset-x-0 bottom-6 flex items-center justify-center gap-1.5 text-xs pointer-events-none transition-opacity duration-700 ${onFilm ? ink : "text-sage-deep"} ${revealed && !musicPlaying ? "opacity-75" : "opacity-0"}`}
          >
            <Music size={11} /> {MUSIC_HINT[lang]}
          </p>
        </div>
      </div>
    </div>
  );
}