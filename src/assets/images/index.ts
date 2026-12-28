import bride from "./bride.webp";
import groom from "./groom.webp";
import p01 from "./photos/photo-01.webp";
import p02 from "./photos/photo-02.webp";
import p03 from "./photos/photo-03.webp";
import p04 from "./photos/photo-04.webp";
import p05 from "./photos/photo-05.webp";
import p06 from "./photos/photo-06.webp";
import p07 from "./photos/photo-07.webp";
import p08 from "./photos/photo-08.webp";
import p09 from "./photos/photo-09.webp";
import p10 from "./photos/photo-10.webp";
import p11 from "./photos/photo-11.webp";
import p13 from "./photos/photo-13.webp";
import p14 from "./photos/photo-14.webp";
import p15 from "./photos/photo-15.webp";
import p16 from "./photos/photo-16.webp";
import p17 from "./photos/photo-17.webp";
import p18 from "./photos/photo-18.webp";
import p19 from "./photos/photo-19.webp";
import p20 from "./photos/photo-20.webp";
import p21 from "./photos/photo-21.webp";
import p22 from "./photos/photo-22.webp";
import p23 from "./photos/photo-23.webp";
import p24 from "./photos/photo-24.webp";
import p29 from "./photos/photo-29.webp";
import s01 from "./photos/small/photo-01.webp";
import s02 from "./photos/small/photo-02.webp";
import s03 from "./photos/small/photo-03.webp";
import s04 from "./photos/small/photo-04.webp";
import s05 from "./photos/small/photo-05.webp";
import s06 from "./photos/small/photo-06.webp";
import s07 from "./photos/small/photo-07.webp";
import s08 from "./photos/small/photo-08.webp";
import s09 from "./photos/small/photo-09.webp";
import s10 from "./photos/small/photo-10.webp";
import s11 from "./photos/small/photo-11.webp";
import s13 from "./photos/small/photo-13.webp";
import s14 from "./photos/small/photo-14.webp";
import s15 from "./photos/small/photo-15.webp";
import s16 from "./photos/small/photo-16.webp";
import s17 from "./photos/small/photo-17.webp";
import s18 from "./photos/small/photo-18.webp";
import s19 from "./photos/small/photo-19.webp";
import s20 from "./photos/small/photo-20.webp";
import s21 from "./photos/small/photo-21.webp";
import s22 from "./photos/small/photo-22.webp";
import s23 from "./photos/small/photo-23.webp";
import s24 from "./photos/small/photo-24.webp";
import s29 from "./photos/small/photo-29.webp";

/** Single entry point for every photo used by the site. Swap files here. */
export const images = {
  bride,
  groom,
  /** Full-screen photo behind the names. */
  hero: p24,
  /** Wide band behind the quote. */
  quote: p07,
  film: p13,
  strip: [s03, s16, s24, s11, s05, s15, s21, s08],
  story: { s1: p08, s2: p05, s3: p14, s4: p24, s5: p20, s6: p16 },
};

export interface Photo {
  /** Full size, for the enlarged view. */
  src: string;
  /** 480 px wide, for the grid. */
  small: string;
  alt: string;
}

/** Every photo in the gallery. The first eight show before "See all photos". */
export const gallery: Photo[] = [
  { src: p11, small: s11, alt: "Face to face at sunset" },
  { src: p24, small: s24, alt: "Hand in hand by the white villa" },
  { src: p03, small: s03, alt: "Walking the palm path" },
  { src: p20, small: s20, alt: "A kiss on the shore" },
  { src: p15, small: s15, alt: "Resting on the sand" },
  { src: p01, small: s01, alt: "Under the lights at night" },
  { src: p22, small: s22, alt: "On the villa steps" },
  { src: p09, small: s09, alt: "An embrace in the golden sea" },
  { src: p02, small: s02, alt: "Afternoon on the beach" },
  { src: p04, small: s04, alt: "Walking between the palms" },
  { src: p05, small: s05, alt: "Laughing under the palms" },
  { src: p06, small: s06, alt: "Holding hands under the palms" },
  { src: p07, small: s07, alt: "Quiet moment by the water" },
  { src: p08, small: s08, alt: "Running to the waves" },
  { src: p10, small: s10, alt: "Turning together at sunset" },
  { src: p13, small: s13, alt: "A kiss in the surf" },
  { src: p14, small: s14, alt: "Close together at dusk" },
  { src: p16, small: s16, alt: "Side by side at the water's edge" },
  { src: p17, small: s17, alt: "By the pool" },
  { src: p18, small: s18, alt: "Poolside beneath the palms" },
  { src: p19, small: s19, alt: "Samrawit's dress in the breeze" },
  { src: p21, small: s21, alt: "Hand in hand by the rocks" },
  { src: p23, small: s23, alt: "Waiting on the steps" },
  { src: p29, small: s29, alt: "Walking through the garden" },
];
