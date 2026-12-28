import type { Wish } from "../data";

/** Messages longer than this are cut and get a "Read more" button. */
const MAX_LETTERS = 110;
const MIN_CARDS = 6;
const MAX_CARDS = 20;

interface WishMarqueeProps {
  wishes: Wish[];
  onReadMore: (wish: Wish) => void;
}

function shorten(message: string) {
  return message.length > MAX_LETTERS ? `${message.slice(0, MAX_LETTERS).trimEnd()}…` : message;
}

/** Endless row of wish cards; pauses on hover. Repeated cards are hidden from screen readers. */
export function WishMarquee({ wishes, onReadMore }: WishMarqueeProps) {
  const shown = wishes.slice(0, MAX_CARDS);
  // A few wishes are repeated so the row is always full.
  const repeats = Math.max(1, Math.ceil(MIN_CARDS / shown.length));
  const row = Array.from({ length: repeats }, () => shown).flat();

  return (
    <div className="mt-14 group">
      <div
        className="flex w-max animate-marquee-slow group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${row.length * 11}s` }}
      >
        {[...row, ...row].map((wish, i) => (
          <article
            key={i}
            aria-hidden={i >= shown.length}
            className="flex flex-col w-[280px] sm:w-[340px] mx-3 sm:mx-4 bg-cream/5 backdrop-blur-sm border border-cream/15 p-7"
          >
            <span className="font-script text-5xl text-gold leading-none">“</span>
            <p className="mt-2 line-clamp-5 break-words text-cream/85 italic font-display text-lg leading-relaxed">
              {shorten(wish.message)}
            </p>
            {wish.message.length > MAX_LETTERS && (
              <button
                onClick={() => onReadMore(wish)}
                tabIndex={i >= shown.length ? -1 : undefined}
                aria-haspopup="dialog"
                className="self-start py-2 text-sm text-gold underline underline-offset-4"
              >
                Read more
              </button>
            )}
            <p className="mt-auto pt-5 truncate text-[11px] tracking-[0.3em] uppercase text-gold">
              — {wish.from}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}