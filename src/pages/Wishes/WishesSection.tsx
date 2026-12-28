import { useEffect, useState } from "react";
import { MessageCircleHeart } from "lucide-react";
import { PageSection } from "@/components/layout/PageSection";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Modal } from "@/components/ui/Modal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefs } from "@/hooks/usePrefs";
import { WishList } from "./components/WishList";
import { WishMarquee } from "./components/WishMarquee";
import { blessings, fetchWishes, type Wish } from "./data";

export function WishesSection() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>(blessings);
  /** The long message the guest tapped; it is shown first in the pop-up. */
  const [picked, setPicked] = useState<Wish | null>(null);

  useEffect(() => {
    fetchWishes()
      .then((list) => {
        if (list.length > 0) setWishes(list);
      })
      .catch((error) => console.error(error));
  }, []);

  const openAll = (first: Wish | null) => {
    setPicked(first);
    setOpen(true);
  };

  return (
    <PageSection id="wishes">
      <Section tone="dark" width="6xl">
        <SectionHeading tone="dark" kicker="Wishes" title="Blessings for our marriage" />
        <WishMarquee wishes={wishes} onReadMore={openAll} />
        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            onClick={() => openAll(null)}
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
          <WishList
            wishes={picked ? [picked, ...wishes.filter((wish) => wish !== picked)] : wishes}
          />
        </Modal>
      )}
    </PageSection>
  );
}