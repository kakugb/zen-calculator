"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { RTL_LOCALES } from "@/lib/i18n";

/**
 * Wraps the app in react-i18next and keeps <html lang> / <html dir> in sync
 * with the active language (rtl for ur / ar / fa).
 */
export default function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const apply = (lng: string) => {
      document.documentElement.lang = lng;
      document.documentElement.dir = RTL_LOCALES.includes(lng) ? "rtl" : "ltr";
    };
    apply(i18n.language);
    i18n.on("languageChanged", apply);
    return () => {
      i18n.off("languageChanged", apply);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
