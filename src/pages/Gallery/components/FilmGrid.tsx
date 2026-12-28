import { useState } from "react";
import { Play } from "lucide-react";
import { Overlay } from "@/components/ui/Overlay";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";
import { films, type Film } from "../data";

/** Poster cards that open the film in a pop-up player. */
export function FilmGrid() {
  const { playing, toggleMusic } = usePrefs();
  const [active, setActive] = useState<Film | null>(null);
  const [resume, setResume] = useState(false);

  // The film has its own sound, so the background music waits for it.
  const play = (film: Film) => {
    setResume(playing);
    if (playing) toggleMusic();
    setActive(film);
  };
  const close = () => {
    setActive(null);
    if (resume) toggleMusic();
    setResume(false);
  };

  return (
    <>
      <div className="mt-10 sm:mt-14 mx-auto max-w-3xl grid gap-6 sm:gap-8">
        {films.map((film) => (
          <Reveal key={film.title}>
            <button
              onClick={() => play(film)}
              aria-label={`Play ${film.title}`}
              className="group relative block w-full aspect-video overflow-hidden shadow-soft"
            >
              <img
                src={film.poster}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-[50%_66%] transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-sage-deep/40 group-hover:bg-sage-deep/20 transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-cream/90 text-sage-deep flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={26} fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-3 left-4 sm:bottom-5 sm:left-5 text-left">
                <span className="block font-display text-xl sm:text-2xl text-white">
                  {film.title}
                </span>
                <span className="block text-xs tracking-[0.25em] uppercase text-white/70">
                  {film.subtitle}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active && (
        <Overlay
          label={active.title}
          onClose={close}
          backdropClassName="bg-black/85"
          closeClassName="text-white"
        >
          <video
            src={active.src}
            controls
            autoPlay
            playsInline
            aria-label={active.title}
            className="max-h-[86dvh] max-w-[92vw]"
          />
        </Overlay>
      )}
    </>
  );
}
