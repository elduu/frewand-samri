import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { translations, type Lang, type TranslationKey } from "@/i18n/translations";
import { PrefsContext, type Prefs } from "./prefsContext";

/** The song is the file public/music.mp3 */
const MUSIC_SRC = `${import.meta.env.BASE_URL}music.mp3`;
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

  // Must be called straight from a tap, or the phone will block the sound.
  const playMusic = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(MUSIC_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.8;
      audio.addEventListener("play", () => setPlaying(true));
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("error", () => setPlaying(false));
      audioRef.current = audio;
    }
    audioRef.current.play().catch((error) => {
      console.error("[music] did not start:", error);
      setPlaying(false);
    });
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
    else playMusic();
  }, [playMusic]);

  // Stop the music when the site closes.
  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioRef.current = null;
    },
    [],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    persist(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    persist(LANG_KEY, lang);
  }, [lang]);

  const toggleDark = useCallback(() => setDark((d) => !d), []);

  const value = useMemo<Prefs>(
    () => ({
      lang,
      setLang,
      dark,
      toggleDark,
      playing,
      toggleMusic,
      prepareMusic: playMusic,
      playMusic,
      t: (key: TranslationKey) => translations[lang][key] ?? translations.en[key],
    }),
    [lang, dark, playing, toggleDark, toggleMusic, playMusic],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}