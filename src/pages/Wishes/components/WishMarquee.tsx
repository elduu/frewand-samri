import { wishes } from "../data";

/** Endless row of wish cards; pauses on hover. The duplicate set is hidden from screen readers. */
export function WishMarquee() {
  return (
    <div className="mt-14 group">
      <div className="flex w-max animate-marquee-slow group-hover:[animation-play-state:paused]">
        {[...wishes, ...wishes].map((wish, i) => (
          <article
            key={i}
            aria-hidden={i >= wishes.length}
            className="w-[280px] sm:w-[340px] mx-3 sm:mx-4 bg-cream/5 backdrop-blur-sm border border-cream/15 p-7"
          >
            <span className="font-script text-5xl text-gold leading-none">“</span>
            <p className="mt-2 text-cream/85 italic font-display text-lg leading-relaxed">
              {wish.message}
            </p>
            <p className="mt-5 text-[11px] tracking-[0.3em] uppercase text-gold">— {wish.from}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
