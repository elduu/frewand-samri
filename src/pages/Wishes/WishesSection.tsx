import { useState } from "react";
import { MessageCircleHeart } from "lucide-react";
import { PageSection } from "@/components/layout/PageSection";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Modal } from "@/components/ui/Modal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefs } from "@/hooks/usePrefs";
import { WishList } from "./components/WishList";
import { WishMarquee } from "./components/WishMarquee";

export function WishesSection() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);

  return (
    <PageSection id="wishes">
      <Section tone="dark" width="6xl">
        <SectionHeading tone="dark" kicker="Wishes" title="Blessings for our marriage" />
        <WishMarquee />
        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className={buttonStyles("outline-gold")}
          >
            <MessageCircleHeart size={16} aria-hidden="true" /> {t("wishes.readAll")}
          </button>
        </div>
      </Section>

      {open && (
        <Modal
          kicker={t("nav.wishes")}
          title={t("wishes.all")}
          closeLabel={t("wishes.close")}
          onClose={() => setOpen(false)}
        >
          <WishList />
        </Modal>
      )}
    </PageSection>
  );
}
