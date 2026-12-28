import { PageSection } from "@/components/layout/PageSection";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { PersonProfile } from "./components/PersonProfile";
import { people } from "./data";

export function AboutSection() {
  return (
    <PageSection id="about">
      <Section tone="paper">
        <SectionHeading kicker="About Us" title="The two of us" />
        <div className="mt-12 sm:mt-16 space-y-14 sm:space-y-20">
          {people.map((person, i) => (
            <PersonProfile key={person.name} person={person} reverse={i % 2 === 1} />
          ))}
        </div>
      </Section>
    </PageSection>
  );
}
