import { images } from "@/assets/images";

/** Endless horizontal photo strip; pauses on hover. */
export function PhotoMarquee() {
  return (
    <section aria-label="Photo strip" className="py-6 bg-paper overflow-hidden group">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {[...images.strip, ...images.strip].map((src, i) => (
          <div
            key={i}
            className="w-[140px] sm:w-[180px] aspect-[2/3] mx-1.5 sm:mx-2 overflow-hidden shadow-soft"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
