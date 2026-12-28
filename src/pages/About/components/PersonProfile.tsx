import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";
import type { Person } from "../data";

interface PersonProfileProps {
  person: Person;
  /** Puts the photo on the right on desktop for visual rhythm. */
  reverse?: boolean;
}

export function PersonProfile({ person, reverse = false }: PersonProfileProps) {
  const { t } = usePrefs();
  return (
    <Reveal className="grid md:grid-cols-2 gap-7 md:gap-16 items-center">
      <div className={`relative ${reverse ? "md:order-2" : ""}`}>
        <div className="aspect-square sm:aspect-[4/5] overflow-hidden shadow-soft">
          <img
            src={person.image}
            alt={t(person.name)}
            loading="lazy"
            width={1024}
            height={1280}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span
          className="absolute -bottom-4 -right-4 hidden sm:block w-32 h-32 border border-gold/60"
          aria-hidden="true"
        />
      </div>

      <div>
        <p className="font-script text-3xl text-gold">{person.role}</p>
        <h3 className="mt-2 text-4xl text-sage-deep">{t(person.name)}</h3>
        <div className="mt-5 h-px w-16 bg-gold" />
        <p className="mt-5 text-sage-deep/75 leading-relaxed text-lg">{person.bio}</p>
      </div>
    </Reveal>
  );
}
