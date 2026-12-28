import type { TranslationKey } from "@/i18n/translations";

export const paths = {
  home: "/",
  invitation: "/invitation",
  calendar: "/calendar",
  story: "/story",
  about: "/about",
  gallery: "/gallery",
  guestGallery: "/guest-gallery",
  rsvp: "/rsvp",
  gifts: "/gifts",
  location: "/location",
  wishes: "/wishes",
} as const;

export interface NavItem {
  path: string;
  labelKey: TranslationKey;
}

/** Order here is the order shown in the navbar, drawer and footer. */
export const navItems: NavItem[] = [
  { path: paths.home, labelKey: "nav.home" },
  { path: paths.invitation, labelKey: "nav.invitation" },
  { path: paths.calendar, labelKey: "nav.calendar" },
  { path: paths.story, labelKey: "nav.story" },
  { path: paths.about, labelKey: "nav.about" },
  { path: paths.gallery, labelKey: "nav.gallery" },
  { path: paths.guestGallery, labelKey: "nav.guest-gallery" },
  { path: paths.rsvp, labelKey: "nav.rsvp" },
  { path: paths.gifts, labelKey: "nav.gifts" },
  { path: paths.location, labelKey: "nav.location" },
  { path: paths.wishes, labelKey: "nav.wishes" },
];

/** Element id of the home-page section shown at a path: "/gallery" → "gallery". */
export const sectionId = (path: string) => path.slice(1) || "home";
