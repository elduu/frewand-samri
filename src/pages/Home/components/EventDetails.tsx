import type { ReactNode } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { usePrefs } from "@/hooks/usePrefs";
import { googleCalendarUrl, icsDataUri } from "@/lib/calendar";

function InfoCard({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-cream/80 backdrop-blur-sm border border-gold/30 p-5 shadow-soft flex gap-4 items-start">
      <span className="text-gold mt-1 shrink-0">{icon}</span>
      <div>
        <p className="text-[11px] tracking-[0.35em] uppercase text-sage-deep/60">{label}</p>
        {children}
      </div>
    </div>
  );
}

/** Date / time / venue cards plus the "add to calendar" buttons. */
export function EventDetails() {
  const { t } = usePrefs();
  const ics = icsDataUri();
  return (
    <div className="space-y-3 sm:space-y-5">
      {/* <InfoCard icon={<CalendarDays />} label="Date">
        <p className="font-display text-xl sm:text-2xl text-sage-deep">{t("date.full")}</p>
        <p className="text-sage-deep/70 text-sm">{t("date.note")}</p>
      </InfoCard>

      <InfoCard icon={<Clock />} label="Time">
        <p className="font-display text-2xl text-sage-deep">{t("time.full")}</p>
        <p className="text-sage-deep/70 text-sm">{t("time.note")}</p>
      </InfoCard>

      <InfoCard icon={<MapPin />} label="Venue">
        <p className="font-display text-xl sm:text-2xl text-sage-deep">{t("venue.name")}</p>
        <p className="text-sage-deep/70 text-sm">{t("venue.area")}</p>
      </InfoCard> */}
{/* 
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 pt-2">
        <a
          href={googleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles("solid", "sm", "col-span-2")}
        >
          Google Calendar
        </a>
        <a href={ics} download="wedding.ics" className={buttonStyles("outline", "sm")}>
          Apple
        </a>
        <a href={ics} download="wedding.ics" className={buttonStyles("outline", "sm")}>
          Outlook
        </a>
      </div> */}
    </div>
  );
}
