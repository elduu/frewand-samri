export interface Film {
  title: string;
  subtitle: string;
  poster: string;
  src: string;
}

/** Turns a Cloudinary video link into a small, silent MP4 that also plays on iPhones, plus a cover picture. */
function cloudinaryFilm(title: string, subtitle: string, link: string): Film {
  const [start, file] = link.split("/upload/");
  const name = file.replace(/\.\w+$/, "");
  return {
    title,
    subtitle,
    // ac_none removes the sound from the video.
    src: `${start}/upload/ac_none,c_limit,q_auto,vc_h264,w_1280/${name}.mp4`,
    // so_2 takes the cover picture from second 2 of the video.
    poster: `${start}/upload/c_limit,q_auto,so_2,w_1000/${name}.jpg`,
  };
}

// Paste your two Cloudinary links here.
export const films: Film[] = [
  cloudinaryFilm(
    "Ferew & Samrawit",
    "Pre-wedding film",
    "https://res.cloudinary.com/dkfawrhqz/video/upload/v1798477263/Img_4235_fas4kp.mp4",
  ),
  cloudinaryFilm(
    "Our Story",
    "Behind the scenes",
    "https://res.cloudinary.com/dkfawrhqz/video/upload/v1798477251/Img_4239_cs7ajq.mp4",
  ),
];