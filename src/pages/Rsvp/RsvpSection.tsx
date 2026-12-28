import { useState } from "react";
import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { submitRsvp, type RsvpValues } from "@/lib/rsvp";
import { RsvpForm } from "./components/RsvpForm";
import { RsvpSuccess } from "./components/RsvpSuccess";

export function RsvpSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (values: RsvpValues) => {
    await submitRsvp(values);
    setSubmitted(true);
  };

  return (
    <PageSection id="rsvp">
      <Section width="3xl">
        <SectionHeading
          kicker="RSVP"
          title="Kindly respond"
          description="Please let us know if you can join us."
        />
        <Reveal>{submitted ? <RsvpSuccess /> : <RsvpForm onSubmit={handleSubmit} />}</Reveal>
      </Section>
    </PageSection>
  );
}
