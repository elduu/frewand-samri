export interface Wish {
  from: string;
  message: string;
}

const WISHES_URL = "https://apibase.inviteyours.com/api/ferewandsamrawit/rsvp";

/** Shown until guests have sent wishes, or if the API cannot be reached. Scripture is from the KJV. */
export const blessings: Wish[] = [
  { from: "Numbers 6:24", message: "The LORD bless thee, and keep thee." },
  {
    from: "Song of Solomon 8:7",
    message: "Many waters cannot quench love, neither can the floods drown it.",
  },
  {
    from: "Mark 10:9",
    message: "What therefore God hath joined together, let not man put asunder.",
  },
  {
    from: "Numbers 6:25",
    message: "The LORD make his face shine upon thee, and be gracious unto thee.",
  },
  { from: "Song of Solomon 6:3", message: "I am my beloved's, and my beloved is mine." },
  { from: "1 Corinthians 16:14", message: "Let all your things be done with charity." },
];

/** Reads the guests' wishes. Accepts a plain list or { data: [...] }, and skips empty wishes. */
export async function fetchWishes(): Promise<Wish[]> {
  const response = await fetch(WISHES_URL);
  if (!response.ok) throw new Error(`Wishes could not be loaded (${response.status})`);
  const body = await response.json();
  const rows: { name?: string; wish?: string }[] = Array.isArray(body) ? body : (body?.data ?? []);
  return rows
    .map((row) => ({ from: row.name?.trim() || "Guest", message: row.wish?.trim() ?? "" }))
    .filter((wish) => wish.message);
}