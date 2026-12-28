import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";
import type { StoryEvent } from "../data";

interface TimelineItemProps {
  event: StoryEvent;
  /** Cards alternate sides on wider screens. */
  alignLeft: boolean;
  index: number;
}

export function TimelineItem({ event, alignLeft, index }: TimelineItemProps) {
  const { t } = usePrefs();
  const title = t(`${event.id}.title`);

  return (
    <Reveal delay={index * 80}>
      <li className="relative sm:grid sm:grid-cols-2 sm:gap-10 pl-8 sm:pl-0">
        <span className="absolute left-0 sm:left-1/2 top-3 w-3 h-3 rounded-full bg-gold ring-4 ring-cream sm:-translate-x-1/2" />
        <div
          className={
            alignLeft ? "sm:col-start-1 sm:text-right sm:pr-10" : "sm:col-start-2 sm:pl-10"
          }
        >
          <p className="font-script text-gold text-2xl">{t(`${event.id}.year`)}</p>
          <article className="mt-3 bg-cream border border-gold/30 shadow-soft overflow-hidden group">
            <div className="overflow-hidden aspect-[16/10] sm:aspect-[4/3]">
              <img
                src={event.image}
                alt={title}
                loading="lazy"
                className="w-full h-full object-cover object-[50%_78%] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="text-2xl text-sage-deep">{title}</h3>
              <p className="mt-3 text-sage-deep/70 leading-relaxed text-sm">
                {t(`${event.id}.text`)}
              </p>
            </div>
          </article>
        </div>
      </li>
    </Reveal>
  );
}
