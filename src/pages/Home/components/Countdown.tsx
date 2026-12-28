import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/config/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import { usePrefs } from "@/hooks/usePrefs";

export function Countdown() {
  const { t } = usePrefs();
  const time = useCountdown(wedding.date);

  const units = [
    { label: t("cd.days"), value: time.days },
    { label: t("cd.hours"), value: time.hours },
    { label: t("cd.minutes"), value: time.minutes },
    { label: t("cd.seconds"), value: time.seconds },
  ];

  return (
    <Section id="countdown" tone="paper" width="5xl">
      <SectionHeading kicker={t("cd.kicker")} title={t("cd.title")} />
      <Reveal className="mt-12">
        <dl className="grid grid-cols-4 gap-2 sm:gap-6 text-center">
          {units.map(({ label, value }) => (
            <div
              key={label}
              className="bg-cream border border-gold/30 px-1 py-6 sm:px-2 sm:py-10 shadow-soft"
            >
              <dd className="font-display text-4xl sm:text-6xl md:text-7xl text-sage-deep tabular-nums">
                {String(value).padStart(2, "0")}
              </dd>
              <dt className="mt-2 text-[11px] sm:text-xs tracking-[0.06em] sm:tracking-[0.35em] uppercase text-sage-deep/60">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
