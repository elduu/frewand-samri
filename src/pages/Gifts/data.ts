import { Gift, Home, Plane, type LucideIcon } from "lucide-react";

export interface GiftFund {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const gifts: GiftFund[] = [
  {
    icon: Home,
    title: "Our First Home",
    description: "Help us begin our life together under one roof.",
  },
  {
    icon: Plane,
    title: "Honeymoon Fund",
    description: "Help us make our first memories as husband and wife.",
  },
  {
    icon: Gift,
    title: "A Gift for the Couple",
    description: "Anything given with love will be treasured.",
  },
];
