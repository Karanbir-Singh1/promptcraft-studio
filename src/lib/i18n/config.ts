export const SUPPORTED_LOCALES = [
  "en",
  "hi",
  "es",
  "fr",
  "de",
  "pt",
  "ar",
  "zh",
  "ja",
  "ko",
  "ru",
  "it",
  "bn",
  "pa",
] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

/** Locales served by the dynamic /[locale] hub route (en is at /, hi is at /hi) */
export const DYNAMIC_HUB_LOCALES = [
  "es",
  "fr",
  "de",
  "pt",
  "ar",
  "zh",
  "ja",
  "ko",
  "ru",
  "it",
  "bn",
  "pa",
] as const;

/**
 * Languages officially listed as supported by Google AdSense for ad serving.
 * Punjabi (pa) remains available as a full utility hub without AdSense ad scripts.
 */
export const ADSENSE_ELIGIBLE_LOCALES = new Set<AppLocale>([
  "en",
  "hi",
  "es",
  "fr",
  "de",
  "pt",
  "ar",
  "zh",
  "ja",
  "ko",
  "ru",
  "it",
  "bn",
]);

export type DynamicHubLocale = (typeof DYNAMIC_HUB_LOCALES)[number];

export interface LanguageMeta {
  code: AppLocale;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  hubPath: string;
}

export const LANGUAGES: Record<AppLocale, LanguageMeta> = {
  en: {
    code: "en",
    nativeName: "English",
    englishName: "English",
    dir: "ltr",
    ogLocale: "en_US",
    hubPath: "/",
  },
  hi: {
    code: "hi",
    nativeName: "हिन्दी",
    englishName: "Hindi",
    dir: "ltr",
    ogLocale: "hi_IN",
    hubPath: "/hi",
  },
  es: {
    code: "es",
    nativeName: "Español",
    englishName: "Spanish",
    dir: "ltr",
    ogLocale: "es_ES",
    hubPath: "/es",
  },
  fr: {
    code: "fr",
    nativeName: "Français",
    englishName: "French",
    dir: "ltr",
    ogLocale: "fr_FR",
    hubPath: "/fr",
  },
  de: {
    code: "de",
    nativeName: "Deutsch",
    englishName: "German",
    dir: "ltr",
    ogLocale: "de_DE",
    hubPath: "/de",
  },
  pt: {
    code: "pt",
    nativeName: "Português",
    englishName: "Portuguese",
    dir: "ltr",
    ogLocale: "pt_BR",
    hubPath: "/pt",
  },
  ar: {
    code: "ar",
    nativeName: "العربية",
    englishName: "Arabic",
    dir: "rtl",
    ogLocale: "ar_SA",
    hubPath: "/ar",
  },
  zh: {
    code: "zh",
    nativeName: "中文",
    englishName: "Chinese",
    dir: "ltr",
    ogLocale: "zh_CN",
    hubPath: "/zh",
  },
  ja: {
    code: "ja",
    nativeName: "日本語",
    englishName: "Japanese",
    dir: "ltr",
    ogLocale: "ja_JP",
    hubPath: "/ja",
  },
  ko: {
    code: "ko",
    nativeName: "한국어",
    englishName: "Korean",
    dir: "ltr",
    ogLocale: "ko_KR",
    hubPath: "/ko",
  },
  ru: {
    code: "ru",
    nativeName: "Русский",
    englishName: "Russian",
    dir: "ltr",
    ogLocale: "ru_RU",
    hubPath: "/ru",
  },
  it: {
    code: "it",
    nativeName: "Italiano",
    englishName: "Italian",
    dir: "ltr",
    ogLocale: "it_IT",
    hubPath: "/it",
  },
  bn: {
    code: "bn",
    nativeName: "বাংলা",
    englishName: "Bengali",
    dir: "ltr",
    ogLocale: "bn_BD",
    hubPath: "/bn",
  },
  pa: {
    code: "pa",
    nativeName: "ਪੰਜਾਬੀ",
    englishName: "Punjabi",
    dir: "ltr",
    ogLocale: "pa_IN",
    hubPath: "/pa",
  },
};

export const LANGUAGE_LIST: LanguageMeta[] = SUPPORTED_LOCALES.map(
  (code) => LANGUAGES[code]
);

export const OUTPUT_LANGUAGE_OPTIONS = [
  ...LANGUAGE_LIST.slice(0, 2).map((lang) => ({
    value: lang.englishName,
    label: `${lang.nativeName} (${lang.englishName})`,
  })),
  { value: "Hinglish", label: "Hinglish (Hindi + English)" },
  ...LANGUAGE_LIST.slice(2).map((lang) => ({
    value: lang.englishName,
    label: `${lang.nativeName} (${lang.englishName})`,
  })),
];

export function isSupportedLocale(value: string): value is AppLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isDynamicHubLocale(value: string): value is DynamicHubLocale {
  return (DYNAMIC_HUB_LOCALES as readonly string[]).includes(value);
}

export function getLocaleDir(locale: AppLocale): "ltr" | "rtl" {
  return LANGUAGES[locale]?.dir ?? "ltr";
}

export function getAllHubHreflangMap(baseUrl: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const lang of LANGUAGE_LIST) {
    map[lang.code] =
      lang.hubPath === "/" ? `${baseUrl}/` : `${baseUrl}${lang.hubPath}`;
  }
  map["x-default"] = `${baseUrl}/`;
  return map;
}
