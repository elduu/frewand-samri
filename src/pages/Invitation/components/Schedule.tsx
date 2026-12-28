import { Camera, CarFront, Church, House } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefs } from "@/hooks/usePrefs";

/** English uses the international clock, Amharic the Ethiopian clock. */
const schedule = [
  {
    icon: Camera,
    en: {
      time: "7:00 AM",
      title: "Morning photo session",
      text: "The day begins with photos of the bride and groom.",
    },
    am: {
      time: "ከጠዋቱ 1:00 ሰዓት",
      title: "የጠዋት ፎቶ ፕሮግራም",
      text: "ቀኑ በሙሽሮቹ የፎቶ ፕሮግራም ይጀምራል።",
    },
  },
  {
    icon: House,
    en: {
      time: "11:00 AM",
      title: "Groom's and bride's homes",
      text: "Guests gather at the groom's home and the bride's home.",
    },
    am: {
      time: "ከጠዋቱ 5:00 ሰዓት",
      title: "በሙሽራው እና በሙሽሪት ቤት",
      text: "እንግዶች በሙሽራው ቤት እና በሙሽሪት ቤት ይሰባሰባሉ።",
    },
  },
  {
    icon: CarFront,
    en: {
      time: "1:00 PM",
      title: "To the bride's home",
      text: "We go to the bride's home.",
    },
    am: {
      time: "ከቀኑ 7:00 ሰዓት",
      title: "ወደ ሙሽሪት ቤት",
      text: "ወደ ሙሽሪት ቤት እንሄዳለን።",
    },
  },
  {
    icon: Church,
    en: {
      time: "2:00 PM",
      title: "Church ceremony & photos",
      text: "The wedding ceremony at the church, followed by photos.",
    },
    am: {
      time: "ከቀኑ 8:00 ሰዓት",
      title: "የቤተ ክርስቲያን ሥነ-ሥርዓት እና ፎቶ",
      text: "የጋብቻ ሥነ-ሥርዓት በቤተ ክርስቲያን፣ ከዚያም የፎቶ ፕሮግራም።",
    },
  },
];

/** The wedding day, hour by hour. */
export function Schedule() {
  const { lang } = usePrefs();
  return (
    <ol className="relative mt-10 sm:mt-14">
      <span
        className="absolute left-6 top-6 bottom-6 w-px bg-gold/40 sm:left-[14.5rem]"
        aria-hidden="true"
      />
      {schedule.map(({ icon: Icon, ...item }, i) => {
        const { time, title, text } = item[lang];
        return (
          <li key={item.en.time}>
            <Reveal
              delay={i * 80}
              className="relative grid grid-cols-[3rem_1fr] sm:grid-cols-[11rem_3rem_1fr] gap-x-5 sm:gap-x-8 pb-8 sm:pb-10"
            >
              <p className="col-start-2 sm:col-start-1 sm:row-start-1 sm:text-right sm:pt-2 font-script text-2xl sm:text-3xl text-gold whitespace-nowrap">
                {time}
              </p>
              <span className="col-start-1 row-start-1 row-span-2 sm:col-start-2 sm:row-span-1 relative w-12 h-12 rounded-full bg-cream border border-gold/60 text-gold flex items-center justify-center">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="col-start-2 sm:col-start-3 sm:pt-2">
                <h3 className="text-2xl text-sage-deep">{title}</h3>
                <p className="mt-1 text-sage-deep/70 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}