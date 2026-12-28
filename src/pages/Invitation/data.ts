import { Church, UsersRound, type LucideIcon } from "lucide-react";
import type { TranslationKey } from "@/i18n/translations";

type ScheduleId = "p1" | "p2";

export interface ScheduleItem {
  id: ScheduleId;
  time: TranslationKey;
  icon: LucideIcon;
}

/** Text for each moment lives in i18n (keys `p1.title`, `p1.text`, …). */
export const schedule: ScheduleItem[] = [
  { id: "p1", time: "time.before", icon: UsersRound },
  { id: "p2", time: "time.full", icon: Church },
];
