import { images } from "@/assets/images";

type StoryId = keyof typeof images.story;

export interface StoryEvent {
  id: StoryId;
  image: string;
}

/** Text for each moment lives in i18n (keys `s1.title`, `s1.year`, `s1.text`, …). */
export const storyEvents: StoryEvent[] = (["s1", "s2", "s3", "s4", "s5", "s6"] as const).map(
  (id) => ({ id, image: images.story[id] }),
);
