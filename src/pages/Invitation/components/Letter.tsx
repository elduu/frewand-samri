import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";

const text = {
  en: {
    title: "Dear Family And Friends",
    verse: "This is the LORD's doing; it is marvellous in our eyes.",
    verseRef: "Psalm 118:23",
    intro: "Together with our families, we joyfully invite you to celebrate our marriage on",
    date: "Saturday, January 9, 2027.",
    place: "The ceremony will be held at the",
    venue: "Everlasting Christ Revelation Church (ECRC),",
    from: "from",
    time: "2:00 PM (8:00 LT).",
    after: "",
    closing: "We would be honored to have you share this special day with us.",
  },
  am: {
    title: "ውድ ቤተሰቦቻችንና ወዳጆቻችን",
    verse: "እግዚአብሔር ይህን አድርጓል፤ ይህም ለዐይናችን ድንቅ ነው።",
    verseRef: "መዝሙር 118:23",
    intro: "ከቤተሰቦቻችን ጋር በመሆን በጋብቻችን ሥነ-ሥርዓት ላይ እንድትገኙልን በደስታ እንጋብዛለን፦",
    date: "ቅዳሜ ጥር 1 ቀን 2019 ዓ.ም።",
    place: "ሥነ-ሥርዓቱ የሚካሄደው በ",
    venue: "ECRC ቤተ ክርስቲያን",
    from: "",
    time: "ከቀኑ 8:00 ሰዓት",
    after: "ጀምሮ",
    closing: "በዚህ ልዩ ቀን የደስታችን ተካፋይ ብትሆኑ ታላቅ ክብር ይሰማናል።",
  },
};

const bold = "font-medium text-sage-deep [font-synthesis:weight]";

/** The invitation, set as simple centred text. */
export function Letter() {
  const { lang } = usePrefs();
  const c = text[lang];

  return (
    <Reveal className="text-center">
      {/* <h2 className="text-4xl sm:text-5xl text-sage-deep">{c.title}</h2> */}

      <blockquote className="mt-8 italic text-sage-deep/70">“{c.verse}”</blockquote>
      <p className="mt-8 font-display text-lg font-medium text-sage-deep">{c.verseRef}</p>

      <div className="mt-8 space-y-8 leading-relaxed text-sage-deep/70">
        <p className="mx-auto max-w-2xl">
          {c.intro} <strong className={bold}>{c.date}</strong> {c.place}{" "}
          <strong className={bold}>{c.venue}</strong>
        </p>
        <p>
          {c.from} <strong className={bold}>{c.time}</strong> {c.after}
        </p>
        <p>{c.closing}</p>
      </div>

      <p className="mt-10 text-5xl" aria-hidden="true">
        💍
      </p>
    </Reveal>
  );
}