import enUi from "./translations/en.json";
import hiUi from "./translations/hi.json";
import esUi from "./translations/es.json";
import frUi from "./translations/fr.json";
import deUi from "./translations/de.json";
import zhUi from "./translations/zh.json";
import zhTwUi from "./translations/zh-TW.json";
import jaUi from "./translations/ja.json";
import arUi from "./translations/ar.json";
import ptUi from "./translations/pt.json";
import ruUi from "./translations/ru.json";

import enStandalone from "./pages/en/standalone.json";
import hiStandalone from "./pages/hi/standalone.json";
import esStandalone from "./pages/es/standalone.json";
import frStandalone from "./pages/fr/standalone.json";
import deStandalone from "./pages/de/standalone.json";
import zhStandalone from "./pages/zh/standalone.json";
import zhTwStandalone from "./pages/zh-TW/standalone.json";
import jaStandalone from "./pages/ja/standalone.json";
import arStandalone from "./pages/ar/standalone.json";
import ptStandalone from "./pages/pt/standalone.json";
import ruStandalone from "./pages/ru/standalone.json";

import enFitGuides from "./pages/en/fit-guides.json";
import hiFitGuides from "./pages/hi/fit-guides.json";
import esFitGuides from "./pages/es/fit-guides.json";
import frFitGuides from "./pages/fr/fit-guides.json";
import deFitGuides from "./pages/de/fit-guides.json";
import zhFitGuides from "./pages/zh/fit-guides.json";
import zhTwFitGuides from "./pages/zh-TW/fit-guides.json";
import jaFitGuides from "./pages/ja/fit-guides.json";
import arFitGuides from "./pages/ar/fit-guides.json";
import ptFitGuides from "./pages/pt/fit-guides.json";
import ruFitGuides from "./pages/ru/fit-guides.json";

import enGuides from "./pages/en/guides.json";
import hiGuides from "./pages/hi/guides.json";
import esGuides from "./pages/es/guides.json";
import frGuides from "./pages/fr/guides.json";
import deGuides from "./pages/de/guides.json";
import zhGuides from "./pages/zh/guides.json";
import zhTwGuides from "./pages/zh-TW/guides.json";
import jaGuides from "./pages/ja/guides.json";
import arGuides from "./pages/ar/guides.json";
import ptGuides from "./pages/pt/guides.json";
import ruGuides from "./pages/ru/guides.json";

import enSpecials from "./pages/en/specials.json";
import hiSpecials from "./pages/hi/specials.json";
import esSpecials from "./pages/es/specials.json";
import frSpecials from "./pages/fr/specials.json";
import deSpecials from "./pages/de/specials.json";
import zhSpecials from "./pages/zh/specials.json";
import zhTwSpecials from "./pages/zh-TW/specials.json";
import jaSpecials from "./pages/ja/specials.json";
import arSpecials from "./pages/ar/specials.json";
import ptSpecials from "./pages/pt/specials.json";
import ruSpecials from "./pages/ru/specials.json";

export const languages = {
  en: "English (EN)",
  hi: "हिन्दी (HI)",
  es: "Español (ES)",
  fr: "Français (FR)",
  de: "Deutsch (DE)",
  zh: "简体中文 (ZH)",
  "zh-tw": "繁體中文 (ZH-TW)",
  ja: "日本語 (JA)",
  ar: "العربية (AR)",
  pt: "Português (PT)",
  ru: "Русский (RU)",
} as const;

export type UiLocale = keyof typeof languages;

export const defaultLang: UiLocale = "en";
export const showDefaultLang = false;

export const nonDefaultLangs: Exclude<UiLocale, "en">[] = [
  "hi",
  "es",
  "fr",
  "de",
  "zh",
  "zh-tw",
  "ja",
  "ar",
  "pt",
  "ru",
];

export const hreflangMap: Record<UiLocale, string> = {
  en: "en",
  hi: "hi",
  es: "es",
  fr: "fr",
  de: "de",
  zh: "zh",
  "zh-tw": "zh-TW",
  ja: "ja",
  ar: "ar",
  pt: "pt",
  ru: "ru",
};

export const htmlLangMap: Record<UiLocale, string> = {
  en: "en",
  hi: "hi",
  es: "es",
  fr: "fr",
  de: "de",
  zh: "zh-Hans",
  "zh-tw": "zh-Hant",
  ja: "ja",
  ar: "ar",
  pt: "pt",
  ru: "ru",
};

export const ogLocaleMap: Record<UiLocale, string> = {
  en: "en_US",
  hi: "hi_IN",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  zh: "zh_CN",
  "zh-tw": "zh_TW",
  ja: "ja_JP",
  ar: "ar_AR",
  pt: "pt_BR",
  ru: "ru_RU",
};

export const shortLangLabelMap: Record<UiLocale, string> = {
  en: "EN",
  hi: "HI",
  es: "ES",
  fr: "FR",
  de: "DE",
  zh: "ZH",
  "zh-tw": "ZH-TW",
  ja: "JA",
  ar: "AR",
  pt: "PT",
  ru: "RU",
};

export function normalizeLocale(raw: string | undefined | null): UiLocale {
  if (!raw) return defaultLang;
  const lower = raw.toLowerCase();
  if (lower === "zh-tw" || lower === "zh-hant") return "zh-tw";
  if (lower in languages) return lower as UiLocale;
  return defaultLang;
}

export const ui: Record<UiLocale, Record<string, string>> = {
  en: enUi as Record<string, string>,
  hi: hiUi as Record<string, string>,
  es: esUi as Record<string, string>,
  fr: frUi as Record<string, string>,
  de: deUi as Record<string, string>,
  zh: zhUi as Record<string, string>,
  "zh-tw": zhTwUi as Record<string, string>,
  ja: jaUi as Record<string, string>,
  ar: arUi as Record<string, string>,
  pt: ptUi as Record<string, string>,
  ru: ruUi as Record<string, string>,
};

export interface LocalizedPageData {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  faqs: { question: string; answer: string }[];
  contentHtml: string;
  fitProblems?: {
    id: string;
    title: string;
    symptom: string;
    cause: string;
    solution: string;
    linkText: string;
    linkUrl: string;
  }[];
}

export interface BscPagesBundle {
  standalone: Record<string, LocalizedPageData>;
  fitGuides: Record<string, LocalizedPageData>;
  guides: Record<string, LocalizedPageData>;
  specials: Record<string, LocalizedPageData>;
}

export const pageBundles: Record<UiLocale, BscPagesBundle> = {
  en: {
    standalone: enStandalone as Record<string, LocalizedPageData>,
    fitGuides: enFitGuides as Record<string, LocalizedPageData>,
    guides: enGuides as Record<string, LocalizedPageData>,
    specials: enSpecials as Record<string, LocalizedPageData>,
  },
  hi: {
    standalone: hiStandalone as Record<string, LocalizedPageData>,
    fitGuides: hiFitGuides as Record<string, LocalizedPageData>,
    guides: hiGuides as Record<string, LocalizedPageData>,
    specials: hiSpecials as Record<string, LocalizedPageData>,
  },
  es: {
    standalone: esStandalone as Record<string, LocalizedPageData>,
    fitGuides: esFitGuides as Record<string, LocalizedPageData>,
    guides: esGuides as Record<string, LocalizedPageData>,
    specials: esSpecials as Record<string, LocalizedPageData>,
  },
  fr: {
    standalone: frStandalone as Record<string, LocalizedPageData>,
    fitGuides: frFitGuides as Record<string, LocalizedPageData>,
    guides: frGuides as Record<string, LocalizedPageData>,
    specials: frSpecials as Record<string, LocalizedPageData>,
  },
  de: {
    standalone: deStandalone as Record<string, LocalizedPageData>,
    fitGuides: deFitGuides as Record<string, LocalizedPageData>,
    guides: deGuides as Record<string, LocalizedPageData>,
    specials: deSpecials as Record<string, LocalizedPageData>,
  },
  zh: {
    standalone: zhStandalone as Record<string, LocalizedPageData>,
    fitGuides: zhFitGuides as Record<string, LocalizedPageData>,
    guides: zhGuides as Record<string, LocalizedPageData>,
    specials: zhSpecials as Record<string, LocalizedPageData>,
  },
  "zh-tw": {
    standalone: zhTwStandalone as Record<string, LocalizedPageData>,
    fitGuides: zhTwFitGuides as Record<string, LocalizedPageData>,
    guides: zhTwGuides as Record<string, LocalizedPageData>,
    specials: zhTwSpecials as Record<string, LocalizedPageData>,
  },
  ja: {
    standalone: jaStandalone as Record<string, LocalizedPageData>,
    fitGuides: jaFitGuides as Record<string, LocalizedPageData>,
    guides: jaGuides as Record<string, LocalizedPageData>,
    specials: jaSpecials as Record<string, LocalizedPageData>,
  },
  ar: {
    standalone: arStandalone as Record<string, LocalizedPageData>,
    fitGuides: arFitGuides as Record<string, LocalizedPageData>,
    guides: arGuides as Record<string, LocalizedPageData>,
    specials: arSpecials as Record<string, LocalizedPageData>,
  },
  pt: {
    standalone: ptStandalone as Record<string, LocalizedPageData>,
    fitGuides: ptFitGuides as Record<string, LocalizedPageData>,
    guides: ptGuides as Record<string, LocalizedPageData>,
    specials: ptSpecials as Record<string, LocalizedPageData>,
  },
  ru: {
    standalone: ruStandalone as Record<string, LocalizedPageData>,
    fitGuides: ruFitGuides as Record<string, LocalizedPageData>,
    guides: ruGuides as Record<string, LocalizedPageData>,
    specials: ruSpecials as Record<string, LocalizedPageData>,
  },
};
