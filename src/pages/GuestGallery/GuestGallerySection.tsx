import { useState } from "react";
import { ArrowLeft, Images, Send } from "lucide-react";
import { PageSection } from "@/components/layout/PageSection";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefs } from "@/hooks/usePrefs";

/** The link to your Telegram bot. */
const TELEGRAM_BOT = "https://t.me/ferewandsamrawitwedding_bot";

/** Address that returns the guests' photos. It is only called when a guest taps "View photos". */
const PHOTOS_URL = "https://apibase.inviteyours.com/api/ferewandsamrawit/photos";

/** Makes the two buttons short enough to sit side by side on a phone. */
const SMALL = "px-4! py-2! tracking-[0.12em]!";

const text = {
  en: {
    kicker: "Guest Gallery",
    title: "Share your memories",
    description:
      "Tap the button and send your photos to our Telegram bot. Every photo becomes part of our story.",
    send: "Send photos",
    view: "View photos",
    loading: "Loading photos…",
    empty: "No photos yet. Be the first to share one!",
    error: "The photos could not be loaded. Please try again later.",
    photo: "Guest photo",
    back: "All photos",
    close: "Close",
  },
  am: {
    kicker: "የእንግዶች ፎቶዎች",
    title: "ትውስታዎችዎን ያካፍሉን",
    description: "ቁልፉን ተጭነው ፎቶዎችዎን ወደ ቴሌግራም ቦት ይላኩ። እያንዳንዱ ፎቶ የታሪካችን አካል ይሆናል።",
    send: "ፎቶ ይላኩ",
    view: "ፎቶዎች ይመልከቱ",
    loading: "ፎቶዎች በመጫን ላይ…",
    empty: "እስካሁን ምንም ፎቶ የለም። የመጀመሪያው ይሁኑ!",
    error: "ፎቶዎቹን መጫን አልተቻለም። እባክዎ ቆየት ብለው ይሞክሩ።",
    photo: "የእንግዳ ፎቶ",
    back: "ሁሉም ፎቶዎች",
    close: "ዝጋ",
  },
};

/** Accepts ["link", …] or [{ "url": "link" }, …], and short links such as "/uploads/1.jpg". */
function readPhotos(body: unknown): string[] {
  if (!Array.isArray(body)) throw new Error("The photos address did not return a list");
  return (body as (string | { url?: string })[])
    .map((photo) => (typeof photo === "string" ? photo : photo.url))
    .filter((link): link is string => Boolean(link))
    .map((link) => new URL(link, PHOTOS_URL).href);
}

type Status = "loading" | "ready" | "error";

export function GuestGallerySection() {
  const { lang } = usePrefs();
  const c = text[lang];
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("loading");
  const [photos, setPhotos] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  // Load again on every opening, so newly sent photos appear.
  const openPhotos = async () => {
    setSelected(null);
    setStatus("loading");
    setOpen(true);
    try {
      const response = await fetch(PHOTOS_URL);
      if (!response.ok) throw new Error(`Photos request failed: ${response.status}`);
      setPhotos(readPhotos(await response.json()));
      setStatus("ready");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const message =
    status === "loading"
      ? c.loading
      : status === "error"
        ? c.error
        : photos.length === 0
          ? c.empty
          : null;

  return (
    <PageSection id="guest-gallery">
      <Section tone="paper">
        <SectionHeading kicker={c.kicker} title={c.title} description={c.description} />
        <Reveal className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={TELEGRAM_BOT}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles("solid", "sm", SMALL)}
          >
            <Send size={14} aria-hidden="true" /> {c.send}
          </a>
          <button
            onClick={openPhotos}
            aria-haspopup="dialog"
            className={buttonStyles("outline", "sm", SMALL)}
          >
            <Images size={14} aria-hidden="true" /> {c.view}
          </button>
        </Reveal>
      </Section>

      {open && (
        <Modal title={c.kicker} closeLabel={c.close} onClose={() => setOpen(false)}>
          {message ? (
            <p role="status" className="py-16 text-center text-sage-deep/70">
              {message}
            </p>
          ) : selected ? (
            <>
              <button
                onClick={() => setSelected(null)}
                className="mb-3 inline-flex min-h-11 items-center gap-2 text-sage-deep hover:text-gold"
              >
                <ArrowLeft size={18} aria-hidden="true" /> {c.back}
              </button>
              <img
                src={selected}
                alt={c.photo}
                className="mx-auto max-h-[55dvh] max-w-full object-contain"
              />
            </>
          ) : (
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
              {photos.map((src, i) => (
                <li key={src}>
                  <button
                    onClick={() => setSelected(src)}
                    aria-label={`${c.photo} ${i + 1}`}
                    className="block aspect-square w-full overflow-hidden"
                  >
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Modal>
      )}
    </PageSection>
  );
}