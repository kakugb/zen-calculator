import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ar from "../public/locales/ar/common.json";
import bn from "../public/locales/bn/common.json";
import de from "../public/locales/de/common.json";
import en from "../public/locales/en/common.json";
import es from "../public/locales/es/common.json";
import fa from "../public/locales/fa/common.json";
import fr from "../public/locales/fr/common.json";
import hi from "../public/locales/hi/common.json";
import id from "../public/locales/id/common.json";
import it from "../public/locales/it/common.json";
import ja from "../public/locales/ja/common.json";
import ko from "../public/locales/ko/common.json";
import ms from "../public/locales/ms/common.json";
import nl from "../public/locales/nl/common.json";
import pa from "../public/locales/pa/common.json";
import pt from "../public/locales/pt/common.json";
import ru from "../public/locales/ru/common.json";
import tr from "../public/locales/tr/common.json";
import ur from "../public/locales/ur/common.json";
import zh from "../public/locales/zh/common.json";

export interface LocaleInfo {
  code: string;
  label: string; // native name shown in the switcher
  /** Flag file in public/flags/ (real SVG image, e.g. "gb" -> /flags/gb.svg). */
  flag: string;
}

export const SUPPORTED_LOCALES: LocaleInfo[] = [
  { code: "en", label: "English", flag: "gb" },
  { code: "ur", label: "اردو", flag: "pk" },
  { code: "hi", label: "हिन्दी", flag: "in" },
  { code: "ar", label: "العربية", flag: "sa" },
  { code: "es", label: "Español", flag: "es" },
  { code: "fr", label: "Français", flag: "fr" },
  { code: "de", label: "Deutsch", flag: "de" },
  { code: "tr", label: "Türkçe", flag: "tr" },
  { code: "pt", label: "Português", flag: "pt" },
  { code: "ru", label: "Русский", flag: "ru" },
  { code: "zh", label: "中文", flag: "cn" },
  { code: "ja", label: "日本語", flag: "jp" },
  { code: "id", label: "Bahasa Indonesia", flag: "id" },
  { code: "bn", label: "বাংলা", flag: "bd" },
  { code: "pa", label: "ਪੰਜਾਬੀ", flag: "in" },
  { code: "fa", label: "فارسی", flag: "ir" },
  { code: "it", label: "Italiano", flag: "it" },
  { code: "nl", label: "Nederlands", flag: "nl" },
  { code: "ko", label: "한국어", flag: "kr" },
  { code: "ms", label: "Bahasa Melayu", flag: "my" },
];

/** Local public path of a locale's real flag image. */
export function flagSrc(locale: LocaleInfo | string): string {
  const code = typeof locale === "string" ? locale : locale.flag;
  return `/flags/${code}.svg`;
}

export const RTL_LOCALES = ["ur", "ar", "fa"];

export const STORAGE_KEY = "zen-lng";

export function getStoredLanguage(): string {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LOCALES.some((l) => l.code === stored)) return stored;
  } catch {
    // localStorage unavailable — fall back to English
  }
  return "en";
}

const resources = {
  ar: { common: ar },
  bn: { common: bn },
  de: { common: de },
  en: { common: en },
  es: { common: es },
  fa: { common: fa },
  fr: { common: fr },
  hi: { common: hi },
  id: { common: id },
  it: { common: it },
  ja: { common: ja },
  ko: { common: ko },
  ms: { common: ms },
  nl: { common: nl },
  pa: { common: pa },
  pt: { common: pt },
  ru: { common: ru },
  tr: { common: tr },
  ur: { common: ur },
  zh: { common: zh },
};

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources,
    lng: getStoredLanguage(),
    fallbackLng: "en",
    ns: ["common"],
    defaultNS: "common",
    interpolation: { escapeValue: false },
  });
}

export function changeLanguage(lng: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // ignore storage failures
  }
  void i18n.changeLanguage(lng);
}

export default i18n;
