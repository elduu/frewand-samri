import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { introClip } from "@/assets/video";
import { wedding } from "@/config/wedding";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { usePrefs } from "@/hooks/usePrefs";
import { EnvelopeDoors } from "./Envelope";
import { Floral } from "./Floral";
import { IntroClip } from "./IntroClip";
import { Ribbon } from "./Ribbon";
import { TapHint } from "./TapHint";

/**
 * 0 sealed · 1 ribbon unties · 2 doors open · 3 "You're cordially invited" over the clip
 * 4 the same words on the card, once the clip ends · 5 fading out · 6 gone
 */
type Stage = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Time (ms) spent in a stage before advancing automatically. The ribbon ends stage 1, the clip stage 3. */
const AUTO_ADVANCE: Partial<Record<Stage, number>> = { 2: 1300, 5: 1000 };

/** Full-screen animated invitation shown when the site first opens. */
export function InvitationGate() {
  const { t, prepareMusic, playMusic } = usePrefs();
  const [stage, setStage] = useState<Stage>(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const onUntied = useCallback(() => setStage((s) => (s === 1 ? 2 : s)), []);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [clipOver, setClipOver] = useState(false);
  const onClipDone = useCallback(() => {
    setClipOver(true);
    setStage((s) => (s === 2 || s === 3 ? 4 : s));
  }, []);

  useLockBodyScroll(stage < 6);
useEffect(() => {
  if (stage === 2) playMusic();
}, [stage, playMusic]);
  useEffect(() => {
    const delay = AUTO_ADVANCE[stage];
    if (delay === undefined) return;
    const next = (stage === 2 && !introClip ? 4 : stage + 1) as Stage;
    const timer = setTimeout(() => setStage(next), delay);
    return () => clearTimeout(timer);
  }, [stage]);

  if (stage === 6) return null;

  const open = () => {
  if (stage !== 0) return;
  prepareMusic();
  // Phones only allow playback that begins with a tap, so start the clip now, behind the envelope.
  videoRef.current?.play().catch(() => {});
  setStage(1);
};
  const enter = () => setStage(5);

  const revealed = stage >= 3;
  // The same words sit over the clip in ivory, then turn to ink as it fades into the card.
  const onFilm = introClip !== null && !clipOver;
  const ink = onFilm ? "text-[#fffaf1] film-text" : "text-sage-deep";
  const accent = onFilm ? "text-[#ffe0a3] film-text" : "text-gold";

  return (
    <div
      role="dialog"
      aria-label={t("inv.kicker")}
      style={{ "--card-w": "min(94vw, 50dvh)" } as CSSProperties}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-paper paper-grain overflow-hidden transition-opacity duration-1000 ${
        stage === 5 ? "opacity-0" : "opacity-100"
      }`}
    >
      <div ref={cardRef} className="relative w-[var(--card-w)] aspect-[9/16] [perspective:1500px]">
        {/* Inner card revealed behind the gates */}
        <div className="absolute inset-0 [@media(max-height:500px)]:[zoom:0.52] invite-card border border-gold/50 shadow-soft flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          {introClip && (
            <IntroClip
              src={introClip}
              videoRef={videoRef}
              playing={stage === 2 || stage === 3}
              finished={!onFilm}
              onDone={onClipDone}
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
              onClick={enter}
              disabled={!revealed}
              className={`mt-6 min-h-11 [@media(max-height:500px)]:min-h-20 px-7 py-3 border text-[11px] tracking-[0.3em] uppercase transition-colors duration-500 ${
                onFilm
                  ? "border-[#fffaf1]/80 bg-black/25 text-[#fffaf1] hover:bg-black/50"
                  : "border-sage-deep/50 text-sage-deep hover:bg-sage-deep hover:text-cream"
              }`}
            >
              {t("inv.enter")}
            </button>
          </div>
        </div>

        <EnvelopeDoors open={stage >= 2} />
      </div>

      <Ribbon
        cardRef={cardRef}
        untied={stage >= 1}
        label={t("inv.open")}
        onOpen={open}
        onUntied={onUntied}
      />

      <TapHint text={t("inv.tap")} hidden={stage > 0} />
    </div>
  );
}
