import { PageSection } from "@/components/layout/PageSection";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { usePrefs } from "@/hooks/usePrefs";
import { Timeline } from "./components/Timeline";

export function StorySection() {
  const { t } = usePrefs();
  return (
    <PageSection id="story">
      <Section width="5xl">
        <SectionHeading kicker={t("story.kicker")} title={t("story.title")} />
        <Timeline />
      </Section>
    </PageSection>
  );
}
