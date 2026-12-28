export interface Wish {
  from: string;
  message: string;
}

/** Blessings from Scripture (KJV). Replace with real messages from guests as they arrive. */
export const wishes: Wish[] = [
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
