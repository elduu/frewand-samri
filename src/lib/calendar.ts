import { wedding } from "@/config/wedding";

const EVENT_LENGTH_MS = 3 * 60 * 60 * 1000;

const formatUtc = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
const eventTitle = () => `${wedding.groom} & ${wedding.bride} Wedding`;
const eventEnd = () => new Date(wedding.date.getTime() + EVENT_LENGTH_MS);

export function googleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: eventTitle(),
    dates: `${formatUtc(wedding.date)}/${formatUtc(eventEnd())}`,
    details: `Join us as we celebrate at ${wedding.venueName}.`,
    location: wedding.venueAddress,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

/** `.ics` data URI — opens in Apple Calendar and Outlook. */
export function icsDataUri(): string {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `SUMMARY:${eventTitle()}`,
    `DTSTART:${formatUtc(wedding.date)}`,
    `DTEND:${formatUtc(eventEnd())}`,
    `LOCATION:${wedding.venueAddress}`,
    `DESCRIPTION:Celebration at ${wedding.venueName}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

/** Day-of-month cells for a month grid, padded with `null` to full weeks (Sunday first). */
export function buildMonthCells(target: Date): (number | null)[] {
  const year = target.getFullYear();
  const month = target.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leading = new Date(year, month, 1).getDay();

  const cells: (number | null)[] = Array(leading).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
