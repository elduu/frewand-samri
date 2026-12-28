import { images } from "@/assets/images";
import type { TranslationKey } from "@/i18n/translations";

export interface Person {
  name: TranslationKey;
  role: string;
  image: string;
  bio: string;
}

export const people: Person[] = [
  {
    name: "name.groomFull",
    role: "The Groom",
    image: images.groom,
    bio: "With a grateful heart, Ferew is counting the days until he and Samrawit begin their life together.",
  },
  {
    name: "name.brideFull",
    role: "The Bride",
    image: images.bride,
    bio: "With joy and faith, Samrawit looks forward to walking into this new chapter with Ferew beside her.",
  },
];
