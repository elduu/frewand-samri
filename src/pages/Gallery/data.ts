import { images } from "@/assets/images";
import { introClip } from "@/assets/video";

export interface Film {
  title: string;
  subtitle: string;
  poster: string;
  src: string;
}

export const films: Film[] = introClip
  ? [
      {
        title: "Ferew & Samrawit",
        subtitle: "Pre-wedding film",
        poster: images.film,
        src: introClip,
      },
    ]
  : [];
