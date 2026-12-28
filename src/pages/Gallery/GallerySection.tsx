import { PageSection } from "@/components/layout/PageSection";
import { PhotoMarquee } from "@/components/ui/PhotoMarquee";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilmGrid } from "./components/FilmGrid";
import { films } from "./data";
import { PhotoGrid } from "./components/PhotoGrid";

export function GallerySection() {
  return (
    <PageSection id="gallery">
      <Section width="7xl">
        <SectionHeading kicker="Gallery" title="Captured in light" />
        <PhotoGrid />
      </Section>

      <PhotoMarquee />

      {films.length > 0 && (
        <Section tone="dark">
          <SectionHeading tone="dark" kicker="Our Film" title="Moments, in motion" />
          <FilmGrid />
        </Section>
      )}
    </PageSection>
  );
}
