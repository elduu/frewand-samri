import { Outlet } from "react-router-dom";
import { InvitationGate } from "@/components/invitation/InvitationGate";
import { ErrorBoundary } from "./ErrorBoundary";
import { FloatingControls } from "./FloatingControls";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SectionScroller } from "./SectionScroller";

/** Chrome around the site: invitation gate, navbar, footer and floating controls. */
export function MainLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-cream focus:text-sage-deep focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SectionScroller />
      <InvitationGate />
      <Navbar />
      <main id="main" className="bg-cream text-sage-deep min-h-[100dvh]">
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingControls />
    </>
  );
}
