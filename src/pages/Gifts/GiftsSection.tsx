import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/config/wedding";
import { GiftCard } from "./components/GiftCard";
import { gifts } from "./data";

export function GiftsSection() {
  return (
    <PageSection id="gifts">
      <Section tone="paper">
        <SectionHeading
          kicker="Gift Registry"
          title="With grateful hearts"
          description="Your presence is the truest gift. Should you wish to give a little more, here are a few ways."
        />
        <div className="mt-10 sm:mt-14 grid md:grid-cols-3 gap-4 sm:gap-6">
          {gifts.map((gift, i) => (
            <Reveal key={gift.title} delay={i * 100}>
              <GiftCard gift={gift} />
            </Reveal>
          ))}
        </div>
      </Section>
    </PageSection>
  );
}
