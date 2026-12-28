import { createContext } from "react";
import type { Lang, TranslationKey } from "@/i18n/translations";

export interface Prefs {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dark: boolean;
  toggleDark: () => void;
  playing: boolean;
  toggleMusic: () => void;
  prepareMusic: () => void;
  playMusic: () => void;
  t: (key: TranslationKey) => string;
}

export const PrefsContext = createContext<Prefs | null>(null);
