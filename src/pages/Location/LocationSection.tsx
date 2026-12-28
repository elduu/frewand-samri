import { Church, House } from "lucide-react";
import { PageSection } from "@/components/layout/PageSection";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefs } from "@/hooks/usePrefs";

/** What the map shows: a place name or coordinates ("latitude,longitude"). */
const MAP = "Everlasting Christ Revelation Church Addis Ababa";

/** `link` is the Google Maps link that opens when the button is tapped. */
const places = [
  {
    icon: House,
    en: "Groom's House",
    am: "የሙሽራው ቤት",
    link: "https://maps.google.com/maps?q=8.942951,38.740689&ll=8.942951,38.740689&z=16",
  },
  {
    icon: House,
    en: "Bride's House",
    am: "የሙሽሪት ቤት",
    link: "https://maps.google.com/maps?q=8.942951,38.740689&ll=8.942951,38.740689&z=16",
  },
  {
    icon: Church,
    en: "Church",
    am: "ቤተ ክርስቲያን",
    link: "https://www.google.com/maps/search/?api=1&query=Everlasting+Christ+Revelation+Church+Addis+Ababa",
  },
];

const text = {
  en: { kicker: "Location", title: "Find us", map: "Map", soon: "soon" },
  am: { kicker: "ቦታ", title: "አድራሻችን", map: "ካርታ", soon: "በቅርቡ" },
};

export function LocationSection() {
  const { lang } = usePrefs();
  const c = text[lang];

  return (
    <PageSection id="location">
      <Section width="5xl">
        <SectionHeading kicker={c.kicker} title={c.title} />

        <Reveal className="mt-10 sm:mt-14">
          {/* The map is taller than its frame, so Google's "Open in Maps" box stays out of view. */}
          <div className="relative h-80 sm:h-96 overflow-hidden shadow-soft border border-gold/30">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(MAP)}&z=16&output=embed`}
              title={c.map}
              className="absolute inset-x-0 -top-[150px] h-[calc(100%+150px)] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3">
            {places.map(({ icon: Icon, link, ...name }) =>
              link ? (
                <a
                  key={name.en}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles("outline")}
                >
                  <Icon size={16} aria-hidden="true" /> {name[lang]}
                </a>
              ) : (
                <p
                  key={name.en}
                  className={buttonStyles("outline", "md", "pointer-events-none opacity-50")}
                >
                  <Icon size={16} aria-hidden="true" /> {name[lang]} ({c.soon})
                </p>
              ),
            )}
          </div>
        </Reveal>
      </Section>
    </PageSection>
  );
}