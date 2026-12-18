"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getLocaleDir,
  isSupportedLocale,
  LANGUAGES,
  type AppLocale,
  type LanguageMeta,
} from "@/lib/i18n/config";
import { getDictionary, type LocaleDictionary } from "@/lib/i18n/dictionaries";

const LOCALE_STORAGE_KEY = "promptcraft_locale_v1";

interface LanguageContextValue {
  locale: AppLocale;
  meta: LanguageMeta;
  dict: LocaleDictionary;
  setLocale: (next: AppLocale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  meta: LANGUAGES.en,
  dict: getDictionary("en"),
  setLocale: () => {},
});

export function LanguageProvider({
  initialLocale = "en",
  children,
}: {
  initialLocale?: AppLocale;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState<AppLocale>(initialLocale);

  // Sync with route-provided initialLocale when navigating to a locale hub
  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  // Restore saved preference on non-hub English pages if user explicitly chose a language
  useEffect(() => {
    if (initialLocale !== "en") return;
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved && isSupportedLocale(saved) && saved !== "en") {
        // Keep English on "/" homepage SSR, restore preference on tool/content pages
        if (window.location.pathname !== "/") {
          setLocaleState(saved);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [initialLocale]);

  // Apply HTML lang and RTL/LTR direction dynamically
  useEffect(() => {
    const dir = getLocaleDir(locale);
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: AppLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        meta: LANGUAGES[locale],
        dict: getDictionary(locale),
        setLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
