import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/assets/images";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Overlay } from "@/components/ui/Overlay";
import { usePrefs } from "@/hooks/usePrefs";

const INITIAL = 8;

const arrow =
  "absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70 disabled:opacity-30 transition";

/** Full-screen photos: swipe or scroll sideways, or use the arrows and arrow keys. */
function PhotoViewer({ start, onClose }: { start: number; onClose: () => void }) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(start);

  // Open on the photo that was tapped, without scrolling past the others.
  useEffect(() => {
    const strip = stripRef.current;
    strip?.scrollTo({ left: start * strip.clientWidth, behavior: "instant" });
  }, [start]);

  const move = useCallback((step: number) => {
    const strip = stripRef.current;
    if (!strip) return;
    const next = Math.round(strip.scrollLeft / strip.clientWidth) + step;
    strip.scrollTo({ left: next * strip.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  return (
    <Overlay label={gallery[current].alt} onClose={onClose}>
      <div className="relative w-screen sm:w-[92vw]">
        <div
          ref={stripRef}
          onScroll={(e) => {
            const strip = e.currentTarget;
            setCurrent(Math.round(strip.scrollLeft / strip.clientWidth));
          }}
          className="flex h-[80dvh] snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none]"
        >
          {gallery.map((photo, i) => (
            <div
              key={photo.src}
              className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-2"
            >
              {/* Only the photos next to the open one are loaded. */}
              {Math.abs(i - current) <= 2 && (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="max-h-full max-w-full object-contain"
                />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => move(-1)}
          disabled={current === 0}
          aria-label="Previous photo"
          className={`${arrow} left-2`}
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => move(1)}
          disabled={current === gallery.length - 1}
          aria-label="Next photo"
          className={`${arrow} right-2`}
        >
          <ChevronRight size={24} />
        </button>

        <p className="mt-3 text-center text-sm text-white/80" aria-live="polite">
          {current + 1} / {gallery.length}
        </p>
      </div>
    </Overlay>
  );
}

/** Portrait photo grid with a "see all" button and a full-screen viewer. */
export function PhotoGrid() {
  const { t } = usePrefs();
  const [opened, setOpened] = useState<number | null>(null);
  const [all, setAll] = useState(false);

  return (
    <>
      <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
        {gallery.slice(0, all ? undefined : INITIAL).map((photo, i) => (
          <button
            key={photo.src}
            onClick={() => setOpened(i)}
            aria-label={`Enlarge photo: ${photo.alt}`}
            className="group relative aspect-[2/3] overflow-hidden shadow-soft"
          >
            <img
              src={photo.small}
              alt={photo.alt}
              width={480}
              height={720}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-sage-deep/0 group-hover:bg-sage-deep/15 transition-colors" />
          </button>
        ))}
      </div>

      <div className="mt-8 sm:mt-10 flex justify-center">
        <button
          onClick={() => setAll((v) => !v)}
          aria-expanded={all}
          className={buttonStyles("outline")}
        >
          {all ? t("gallery.less") : `${t("gallery.all")} (${gallery.length})`}
        </button>
      </div>

      {opened !== null && <PhotoViewer start={opened} onClose={() => setOpened(null)} />}
    </>
  );
}