import { storyEvents } from "../data";
import { TimelineItem } from "./TimelineItem";

export function Timeline() {
  return (
    <div className="relative mt-12 sm:mt-16">
      <span
        className="absolute left-1.5 sm:left-1/2 top-0 bottom-0 w-px bg-gold/40 sm:-translate-x-1/2"
        aria-hidden="true"
      />
      <ol className="space-y-8 sm:space-y-12">
        {storyEvents.map((event, i) => (
          <TimelineItem key={event.id} event={event} alignLeft={i % 2 === 0} index={i} />
        ))}
      </ol>
    </div>
  );
}
