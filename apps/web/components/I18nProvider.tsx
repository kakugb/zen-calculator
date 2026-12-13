"use client";

import { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { RTL_LOCALES } from "@/lib/i18n";
import {
  ensureLocaleLoaded,
  isLocaleLoaded,
} from "@zen-calculator/calculators";

/**
 * Wraps the app in react-i18next and keeps <html lang> / <html dir> in sync
 * with the active language (rtl for ur / ar / fa).
 *
 * Calculator content overlays are lazy-loaded per language, so a returning
 * visitor whose saved language is not English would briefly see English
 * calculator content while the overlay chunk downloads. To avoid that
 * flash of wrong-language content, the page stays covered by a small
 * branded loading screen until the saved language's overlays are ready
 * (with a timeout fallback that reveals English content rather than
 * ever getting stuck). The cover is toggled by class only, so the
 * server-rendered HTML matches on hydration.
 */
export default function I18nProvider({ children }: { children: React.ReactNode }) {
  const [contentReady, setContentReady] = useState(
    () => i18n.language === "en" || isLocaleLoaded(i18n.language),
  );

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

  useEffect(() => {
    if (contentReady) return;
    let cancelled = false;
    // Never get stuck: reveal the page (English fallback content) if the
    // overlay chunk has not arrived within 5 seconds.
    const fallback = window.setTimeout(() => {
      if (!cancelled) setContentReady(true);
    }, 5000);
    void ensureLocaleLoaded(i18n.language)
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) {
          window.clearTimeout(fallback);
          setContentReady(true);
        }
      });
    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
    };
    // Only the initial language matters here; later switches are handled
    // atomically by changeLanguage() (load first, then switch).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <div
        suppressHydrationWarning
        className={contentReady ? undefined : "hidden"}
      >
        {children}
      </div>
      <div
        role="status"
        aria-label="Loading"
        suppressHydrationWarning
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-cream dark:bg-night-900 ${
          contentReady ? "hidden" : ""
        }`}
      >
        <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-3xl bg-gradient-to-br from-sage-500 to-sage-800 text-2xl font-extrabold text-white shadow-card">
          Z
        </span>
        <span className="text-lg font-extrabold tracking-tight text-ink dark:text-parchment">
          Zen Calculator
        </span>
      </div>
    </I18nextProvider>
  );
}
