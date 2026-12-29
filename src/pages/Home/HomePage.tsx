import { Page } from "@/components/layout/Page";
import { PageSection } from "@/components/layout/PageSection";
import { wedding } from "@/config/wedding";
import { AboutSection } from "@/pages/About/AboutSection";
import { GallerySection } from "@/pages/Gallery/GallerySection";
import { GiftsSection } from "@/pages/Gifts/GiftsSection";
import { GuestGallerySection } from "@/pages/GuestGallery/GuestGallerySection";
import { InvitationSection } from "@/pages/Invitation/InvitationSection";
import { LocationSection } from "@/pages/Location/LocationSection";
import { RsvpSection } from "@/pages/Rsvp/RsvpSection";
import { StorySection } from "@/pages/Story/StorySection";
import { WishesSection } from "@/pages/Wishes/WishesSection";
import { Celebration } from "./components/Celebration";
import { Countdown } from "./components/Countdown";
import { Hero } from "./components/Hero";
import { QuoteBanner } from "./components/QuoteBanner";

/** The whole site on one page, in menu order. */
export default function HomePage() {
  return (
    <Page
      title={`${wedding.groom} & ${wedding.bride} — ${wedding.dateLabel} · ${wedding.locationLabel}`}
      offsetNav={false}
    >
      <PageSection id="home">
        <Hero />
      </PageSection>
           <Countdown />
      <InvitationSection />
      <PageSection id="calendar">
        <Celebration />
   
      </PageSection>
      {/* <StorySection /> */}
      <AboutSection />
      <QuoteBanner />
      <GallerySection />
      
      <RsvpSection />
        <WishesSection />
        <GuestGallerySection />
      {/* <GiftsSection /> */}
      <LocationSection />
    
    </Page>
  );
}
