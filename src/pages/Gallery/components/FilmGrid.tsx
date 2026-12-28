import { useState } from "react";
import { Play } from "lucide-react";
import { Overlay } from "@/components/ui/Overlay";
import { Reveal } from "@/components/ui/Reveal";
import { films, type Film } from "../data";

/** Poster cards that open the film in a pop-up player. The films are silent, so the music keeps playing. */
export function FilmGrid() {
  const [active, setActive] = useState<Film | null>(null);

  return (
    <>
      <div className="mt-10 sm:mt-14 mx-auto max-w-5xl grid gap-6 sm:grid-cols-2 sm:gap-8">
        {films.map((film) => (
          <Reveal key={film.src}>
            <button
              onClick={() => setActive(film)}
              aria-label={`Play ${film.title}`}
              className="group relative block w-full aspect-video overflow-hidden bg-sage-deep shadow-soft"
            >
              <img
                src={film.poster}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-sage-deep/40 group-hover:bg-sage-deep/20 transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cream/90 text-sage-deep flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={24} fill="currentColor" />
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
          onClose={() => setActive(null)}
          backdropClassName="bg-black/85"
          closeClassName="text-white"
        >
          <video
            src={active.src}
            poster={active.poster}
            controls
            autoPlay
            muted
            loop
            playsInline
            aria-label={active.title}
            className="max-h-[86dvh] max-w-[92vw]"
          />
        </Overlay>
      )}
    </>
  );
}