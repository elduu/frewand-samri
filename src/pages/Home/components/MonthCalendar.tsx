import { wedding } from "@/config/wedding";
import { buildMonthCells } from "@/lib/calendar";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

/** A printed-calendar style month grid with the wedding day highlighted. */
export function MonthCalendar() {
  const target = wedding.date;
  const cells = buildMonthCells(target);
  const month = target.toLocaleString("en-US", { month: "long" });
  const weddingDay = target.getDate();

  return (
    <div
      className="relative bg-cream border border-gold/40 shadow-soft p-4 pt-6 sm:p-10 animate-calendar-in"
      style={{
        backgroundImage:
          "linear-gradient(180deg, color-mix(in oklab, var(--color-gold) 8%, var(--color-cream)) 0%, var(--color-cream) 14%)",
      }}
    >
      {/* binding rings */}
      <div className="absolute -top-3 left-0 right-0 flex justify-center gap-16" aria-hidden="true">
        <span className="w-2 h-6 bg-sage-deep/70 rounded-full" />
        <span className="w-2 h-6 bg-sage-deep/70 rounded-full" />
      </div>

      <header className="text-center border-b border-gold/30 pb-4">
        <p className="text-xs tracking-[0.5em] uppercase text-gold">{target.getFullYear()}</p>
        <h3 className="mt-1 font-display text-4xl sm:text-5xl text-sage-deep">{month}</h3>
      </header>

      <div className="mt-6 grid grid-cols-7 gap-1 sm:gap-2 text-center">
        {WEEKDAYS.map((d, i) => (
          <div
            key={i}
            className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-sage-deep/50 py-2"
          >
            {d}
          </div>
        ))}
        {cells.map((day, i) => (
          <div
            key={i}
            className={`aspect-square flex items-center justify-center text-sm sm:text-base font-display ${
              day ? "text-sage-deep/70" : "text-transparent"
            }`}
          >
            {day === weddingDay ? (
              <span className="relative inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11">
                <span className="absolute inset-0 rounded-full bg-gold animate-pulse-ring" />
                <span className="absolute inset-0 rounded-full bg-gold" />
                <span className="relative font-display text-cream text-lg sm:text-xl">{day}</span>
              </span>
            ) : (
              (day ?? "")
            )}
          </div>
        ))}
      </div>

      <p className="mt-6 text-center font-script text-3xl text-gold">
        {wedding.groom} &amp; {wedding.bride}
      </p>
    </div>
  );
}
