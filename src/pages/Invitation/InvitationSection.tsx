import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefs } from "@/hooks/usePrefs";
import { Letter } from "./components/Letter";
import { Schedule } from "./components/Schedule";

export function InvitationSection() {
  const { t } = usePrefs();
  return (
    <PageSection id="invitation">
      <Section tone="paper" width="3xl">
        <SectionHeading kicker={t("nav.invitation")} title={t("wel.kicker")} />
        <Letter />
      </Section>

      <Section id="schedule" width="3xl">
        <SectionHeading
          kicker={t("schedule.kicker")}
          title={t("schedule.title")}
          description={t("date.full")}
        />
        <Schedule />
      </Section>

      <Section tone="dark" width="3xl">
        <SectionHeading tone="dark" kicker={t("prayer.kicker")} title={t("prayer.title")} />
        <Reveal className="mt-10 text-center">
          <p className="font-display text-xl sm:text-2xl leading-relaxed text-cream/90">
            {t("prayer.text")}
          </p>
          <blockquote className="mt-10 font-display italic text-lg text-cream/75">
            {t("prayer.verse")}
          </blockquote>
          <p className="mt-3 text-[11px] tracking-[0.35em] uppercase text-gold">
            {t("prayer.ref")}
          </p>
        </Reveal>
      </Section>
    </PageSection>
  );
}
