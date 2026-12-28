import { buttonStyles } from "@/components/ui/buttonStyles";
import type { GiftFund } from "../data";

export function GiftCard({ gift }: { gift: GiftFund }) {
  const Icon = gift.icon;
  return (
    <article className="bg-cream border border-gold/30 p-6 sm:p-8 shadow-soft h-full flex flex-col">
      <Icon className="text-gold" aria-hidden="true" />
      <h3 className="mt-5 text-2xl text-sage-deep">{gift.title}</h3>
      <p className="mt-2 text-sage-deep/70 flex-1">{gift.description}</p>

      <button className={buttonStyles("outline", "sm", "mt-6")}>Contribute</button>
    </article>
  );
}
