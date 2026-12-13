/**
 * Browser locale loader: calculator-content overlays are served as static
 * JSON (one file per locale, generated at build time by
 * `scripts/build-locale-content.mjs` into `public/locale-content/`) and
 * fetched on demand, so the client bundle never contains translations
 * for languages the visitor is not using.
 */
import { useSyncExternalStore } from "react";
import {
  getLocaleLoadVersion,
  setLocaleLoader,
  subscribeLocaleLoad,
  type CalculatorTranslation,
} from "@zen-calculator/calculators";

/** Register the fetch-based loader (call once, at app startup). */
export function registerFetchLocaleLoader(): void {
  setLocaleLoader(async (locale: string) => {
    const res = await fetch(`/locale-content/${locale}.json`);
    if (!res.ok) {
      throw new Error(
        `Failed to fetch locale content for "${locale}" (HTTP ${res.status})`,
      );
    }
    return (await res.json()) as Record<string, CalculatorTranslation>;
  });
}

/**
 * Re-renders the calling component whenever a locale's overlays finish
 * loading. Include the returned version in `useMemo` dependencies that
 * call `localize*()` / `searchCalculators()`, so content memoized before
 * the lazy load finished is recomputed with the translations.
 */
export function useLocaleLoadVersion(): number {
  return useSyncExternalStore(
    subscribeLocaleLoad,
    getLocaleLoadVersion,
    getLocaleLoadVersion,
  );
}
