import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { wedding } from "@/config/wedding";
import { translations, type Lang, type TranslationKey } from "@/i18n/translations";
import { PrefsContext, type Prefs } from "./prefsContext";

const LANG_KEY = "lang";
const THEME_KEY = "theme";

function readLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    return stored === "am" || stored === "en" ? stored : "en";
  } catch {
    return "en";
  }
}

function readDark(): boolean {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false;
  }
}

function persist(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode) — preference just isn't remembered */
  }
}

/** Language, theme and background-music state shared by the whole app. */
export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang);
  const [dark, setDark] = useState<boolean>(readDark);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    persist(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    persist(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => () => audioRef.current?.pause(), []);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(wedding.musicUrl);
      audio.loop = true;
      audio.volume = 0.4;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const prepareMusic = useCallback(() => {
  const audio = getAudio();
  audio.muted = true;
  audio.play().catch(() => {});
}, [getAudio]);

const playMusic = useCallback(() => {
  const audio = getAudio();
  if (audio.muted) {
    audio.currentTime = 0;
    audio.muted = false;
  }
  audio
    .play()
    .then(() => setPlaying(true))
    .catch(() => setPlaying(false));
}, [getAudio]);

  const toggleMusic = useCallback(() => {
    const audio = getAudio();
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, [getAudio, playMusic]);

  const toggleDark = useCallback(() => setDark((d) => !d), []);

  const value = useMemo<Prefs>(
    () => ({
      lang,
      setLang,
      dark,
      toggleDark,
      playing,
      toggleMusic,
      prepareMusic,
      playMusic,
      t: (key: TranslationKey) => translations[lang][key] ?? translations.en[key],
    }),
    [lang, dark, playing, toggleDark, toggleMusic, prepareMusic, playMusic],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}
