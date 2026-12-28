import { wishes } from "../data";

/** Every message in full, shown inside the pop-up. */
export function WishList() {
  return (
    <ul className="grid sm:grid-cols-2 gap-3 sm:gap-5">
      {wishes.map((wish) => (
        <li key={wish.from} className="bg-cream border border-gold/30 p-5 sm:p-6">
          <p className="italic font-display text-lg leading-relaxed text-sage-deep">
            “{wish.message}”
          </p>
          <p className="mt-3 text-[11px] tracking-[0.2em] uppercase text-gold">— {wish.from}</p>
        </li>
      ))}
    </ul>
  );
}
