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
  /** True while the guest wants music, even if the phone has paused it. */
  const wantsMusic = useRef(false);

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
      audio.preload = "auto";
      audio.volume = 0.4;
      // Follow the real state, because phones can pause the music by themselves.
      audio.addEventListener("play", () => setPlaying(true));
      audio.addEventListener("pause", () => setPlaying(false));
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const playMusic = useCallback(() => {
    wantsMusic.current = true;
    getAudio()
      .play()
      .catch((error) => console.error("Music could not start:", error));
  }, [getAudio]);

  // Runs inside the guest's tap. iPhones refuse sound that starts any other way.
  const prepareMusic = playMusic;

  // If the phone refused or paused the music, the guest's next tap brings it back.
  useEffect(() => {
    const resume = () => {
      if (wantsMusic.current && audioRef.current?.paused) playMusic();
    };
    document.addEventListener("click", resume);
    return () => document.removeEventListener("click", resume);
  }, [playMusic]);

  const toggleMusic = useCallback(() => {
    const audio = getAudio();
    if (audio.paused) {
      playMusic();
    } else {
      wantsMusic.current = false;
      audio.pause();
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