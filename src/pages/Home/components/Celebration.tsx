import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventDetails } from "./EventDetails";
import { MonthCalendar } from "./MonthCalendar";

export function Celebration() {
  return (
    <Section tone="paper" className="relative">
      {/* Layered background */}
      <div
        className="absolute inset-0 opacity-[0.45] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, color-mix(in oklab, var(--color-gold) 22%, transparent), transparent 45%), radial-gradient(circle at 85% 80%, color-mix(in oklab, var(--color-sage) 28%, transparent), transparent 50%)",
        }}
        aria-hidden="true"
      />
      <svg
        className="absolute top-4 right-3 w-14 sm:top-10 sm:right-10 sm:w-24 text-gold/30 animate-float"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M50 5C30 25 20 50 25 80c20-10 35-30 25-75Z" />
      </svg>
      <svg
        className="hidden sm:block absolute bottom-12 left-8 w-28 text-sage/30 animate-float [animation-delay:3s]"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M50 95C70 75 80 50 75 20c-20 10-35 30-25 75Z" />
      </svg>

      <div className="relative">
        <SectionHeading kicker="Save the Date" title="The Celebration" />
        <div className="mt-12 sm:mt-14 grid lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
          <Reveal>
            <MonthCalendar />
          </Reveal>
          <Reveal delay={120}>
            <EventDetails />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
