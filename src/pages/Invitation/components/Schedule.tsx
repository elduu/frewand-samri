import { Camera, CarFront, Church, Gem, HeartHandshake, House } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";

/** English uses the international clock, Amharic the Ethiopian clock. */
const schedule = [
  {
    icon: Camera,
    en: {
      time: "9:30 AM",
      hours: "9:30 AM – 12:00 PM",
      title: "Groom's photos",
      text: "Photos with the groomsmen and family at the groom's home.",
    },
    am: {
      time: "ከጠዋቱ 3:30 ሰዓት",
      hours: "ከ3:30 እስከ 6:00 ሰዓት",
      title: "የሙሽራው የፎቶ ጊዜ",
      text: "በሙሽራው ቤት ከሚዜዎች እና ከቤተሰብ ጋር የፎቶ ጊዜ።",
    },
  },
  {
    icon: House,
    en: {
      time: "10:00 AM",
      hours: "From 10:00 AM",
      title: "Guests gather",
      text: "Guests gather at the groom's home and the bride's home.",
    },
    am: {
      time: "ከጠዋቱ 4:00 ሰዓት",
      hours: "ከ4:00 ሰዓት ጀምሮ",
      title: "የእንግዶች መሰባሰቢያ",
      text: "እንግዶች በሙሽራው ቤት እና በሙሽሪት ቤት ይሰባሰባሉ።",
    },
  },
  {
    icon: Camera,
    en: {
      time: "11:00 AM",
      hours: "11:00 AM – 1:00 PM",
      title: "Bride's photos",
      text: "Photos with the bridesmaids and family at the bride's home.",
    },
    am: {
      time: "ከጠዋቱ 5:00 ሰዓት",
      hours: "ከ5:00 እስከ 7:00 ሰዓት",
      title: "የሙሽሪት የፎቶ ጊዜ",
      text: "በሙሽሪት ቤት ከሚዜዎች እና ከቤተሰብ ጋር የፎቶ ጊዜ።",
    },
  },
  {
    icon: CarFront,
    en: {
      time: "12:00 PM",
      hours: "12:00 – 12:40 PM",
      title: "To the bride's home",
      text: "The groom sets off for the bride's home.",
    },
    am: {
      time: "ከቀኑ 6:00 ሰዓት",
      hours: "ከ6:00 እስከ 6:40 ሰዓት",
      title: "ጉዞ ወደ ሙሽሪት ቤት",
      text: "ሙሽራው ወደ ሙሽሪት ቤት ጉዞ ይጀምራል።",
    },
  },
  {
    icon: HeartHandshake,
    en: {
      time: "12:40 PM",
      hours: "12:40 – 1:10 PM",
      title: "Blessing and photos",
      text: "The groom arrives at the bride's home for the blessing and photos.",
    },
    am: {
      time: "ከቀኑ 6:40 ሰዓት",
      hours: "ከ6:40 እስከ 7:10 ሰዓት",
      title: "የምርቃት እና የፎቶ ጊዜ",
      text: "ሙሽራው ሙሽሪት ቤት ይደርሳል፣ የምርቃት እና የፎቶ ጊዜ ይሆናል።",
    },
  },
  {
    icon: Church,
    en: {
      time: "2:00 PM",
      hours: "2:00 – 4:00 PM",
      title: "Church program begins",
      text: "Opening prayer and worship at ECRC. Please be seated before 2:00 PM.",
    },
    am: {
      time: "ከቀኑ 8:00 ሰዓት",
      hours: "ከ8:00 እስከ 10:00 ሰዓት",
      title: "የቤተ ክርስቲያን ፕሮግራም ይጀመራል",
      text: "በECRC የመክፈቻ ጸሎት እና አምልኮ። እባክዎ ከ8:00 ሰዓት በፊት ይገኙ።",
    },
  },
  {
    icon: Gem,
    en: {
      time: "3:00 PM",
      hours: "3:00 – 4:00 PM",
      title: "Vows and worship",
      text: "The couple make their promises, with prayer and worship. The program ends around 4:00 PM.",
    },
    am: {
      time: "ከቀኑ 9:00 ሰዓት",
      hours: "ከ9:00 እስከ 10:00 ሰዓት",
      title: "የቃል ኪዳን እና የአምልኮ ጊዜ",
      text: "ሙሽሮቹ ቃል ኪዳን ይገባሉ፣ ጸሎት እና አምልኮ ይሆናል። ፕሮግራሙ በ10:00 ሰዓት አካባቢ ይጠናቀቃል።",
    },
  },
];

/** The wedding day, hour by hour. */
export function Schedule() {
  const { lang } = usePrefs();
  return (
    <ol className="relative mt-10 sm:mt-14">
      <span
        className="absolute left-6 top-6 bottom-6 w-px bg-gold/40 sm:left-[16rem]"
        aria-hidden="true"
      />
      {schedule.map(({ icon: Icon, ...item }, i) => {
        const { time, hours, title, text } = item[lang];
        return (
          <li key={item.en.time}>
            <Reveal
              delay={i * 80}
              className="relative grid grid-cols-[3rem_1fr] sm:grid-cols-[12.5rem_3rem_1fr] gap-x-5 sm:gap-x-8 pb-8 sm:pb-10"
            >
              <p className="col-start-2 sm:col-start-1 sm:row-start-1 sm:text-right sm:pt-2 font-script text-2xl sm:text-3xl text-gold whitespace-nowrap">
                {time}
              </p>
              <span className="col-start-1 row-start-1 row-span-2 sm:col-start-2 sm:row-span-1 relative w-12 h-12 rounded-full bg-cream border border-gold/60 text-gold flex items-center justify-center">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="col-start-2 sm:col-start-3 sm:pt-2">
                <h3 className="text-2xl text-sage-deep">{title}</h3>
                <p className="mt-1 text-sm text-gold">{hours}</p>
                <p className="mt-1 text-sage-deep/70 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}