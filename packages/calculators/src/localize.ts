/**
 * Locale-aware calculator content.
 *
 * English definitions are the source of truth. Per-locale translation
 * overlays live in `./locales/<lng>/<slug>.json` and are merged onto the
 * English definition by `localizeDefinition()`. Any field missing from an
 * overlay falls back to English, so a locale can be shipped incrementally
 * and other locales stay on English until translated.
 *
 * Lazy loading: overlay registries are loaded on demand through a
 * registered loader (`setLocaleLoader()` + `ensureLocaleLoaded()`), so
 * the client bundle only ever ships the active locale (plus English).
 * The web app registers a fetch-based loader (static JSON per locale,
 * generated at build time); the NestJS API registers the Node loader
 * (`./node-loader`, a require of the compiled registry) and preloads
 * every locale at startup. The synchronous `localizeDefinition()` /
 * `getTranslation()` helpers read from the in-memory cache and fall back
 * to English for locales that have not been loaded yet — callers that
 * switch language must await `ensureLocaleLoaded()` first (the web
 * app's `changeLanguage()` does this).
 */
import type {
  CalculatorDefinition,
  CalculatorTranslation,
} from "./types";

/** Locales with calculator-content overlays (not just UI chrome). */
export const CONTENT_LOCALES = [
  "ur",
  "hi",
  "ar",
  "es",
  "fr",
  "de",
  "tr",
  "pt",
  "ru",
  "zh",
  "ja",
  "id",
  "bn",
  "pa",
  "fa",
  "it",
  "nl",
  "ko",
  "ms",
] as const;

export type ContentLocale = (typeof CONTENT_LOCALES)[number];

function isContentLocale(locale: string): locale is ContentLocale {
  return (CONTENT_LOCALES as readonly string[]).includes(locale);
}

/** In-memory cache of loaded locale overlays (English needs none). */
const loadedTranslations: Partial<
  Record<string, Record<string, CalculatorTranslation>>
> = {};

/** In-flight loads, shared between concurrent callers. */
const loadingPromises: Partial<Record<string, Promise<void>>> = {};

/**
 * How a locale's overlays get loaded. The default is "no loader": locales
 * are simply unavailable (English fallback) until one is registered, so
 * this module never pulls any registry into a bundle by itself.
 *
 * - Web (browser): the app registers a fetch-based loader that downloads
 *   `/locale-content/<lng>.json` (static JSON generated at build time).
 * - Server (NestJS API): the API registers the Node loader
 *   (`./node-loader`, a require of the compiled registry) and preloads
 *   every locale at startup.
 */
export type LocaleLoader = (
  locale: string,
) => Promise<Record<string, CalculatorTranslation>>;

let localeLoader: LocaleLoader | null = null;

/**
 * Version counter bumped every time a locale's overlays finish loading.
 * React components subscribe via `subscribeLocaleLoad()` and include the
 * version in their memo dependencies, so content computed before a lazy
 * load finished (e.g. a returning visitor's first render) is recomputed
 * once the overlays arrive — a plain language change alone cannot
 * invalidate those memos, because `i18n.language` does not change when
 * the saved language's overlays finish loading after mount.
 */
let localeLoadVersion = 0;
const localeLoadListeners = new Set<() => void>();

export function getLocaleLoadVersion(): number {
  return localeLoadVersion;
}

export function subscribeLocaleLoad(listener: () => void): () => void {
  localeLoadListeners.add(listener);
  return () => {
    localeLoadListeners.delete(listener);
  };
}

function bumpLocaleLoadVersion(): void {
  localeLoadVersion += 1;
  for (const listener of localeLoadListeners) listener();
}

/** Register how `ensureLocaleLoaded()` fetches a locale's overlays. */
export function setLocaleLoader(loader: LocaleLoader): void {
  localeLoader = loader;
}

/**
 * Load a locale's overlay registry on demand, through the registered
 * loader (see `setLocaleLoader`). No-op for English, for locales without
 * overlays, and for locales already loaded. Rejects when the loader fails
 * (callers should fall back to English content).
 */
export function ensureLocaleLoaded(locale: string): Promise<void> {
  if (!locale || locale === "en" || !isContentLocale(locale)) {
    return Promise.resolve();
  }
  if (loadedTranslations[locale]) return Promise.resolve();
  if (!localeLoader) return Promise.resolve();
  const pending =
    loadingPromises[locale] ??
    (loadingPromises[locale] = localeLoader(locale)
      .then((translations) => {
        loadedTranslations[locale] = translations;
        bumpLocaleLoadVersion();
      })
      .catch((err: unknown) => {
        delete loadingPromises[locale];
        throw err;
      }));
  return pending;
}

/** True when the locale needs no overlay (English/unknown) or is loaded. */
export function isLocaleLoaded(locale: string): boolean {
  return (
    !locale || locale === "en" || Boolean(loadedTranslations[locale])
  );
}

/**
 * Preload every content locale (server startup: bundle size is not a
 * concern there, and synchronous `localizeDefinition()` calls must see
 * all locales from the first request).
 */
export async function preloadAllLocales(): Promise<void> {
  await Promise.all(CONTENT_LOCALES.map((lng) => ensureLocaleLoaded(lng)));
}

/** Raw overlay for one calculator, or undefined when untranslated/unloaded. */
export function getTranslation(
  slug: string,
  locale: string,
): CalculatorTranslation | undefined {
  if (!locale || locale === "en") return undefined;
  return loadedTranslations[locale]?.[slug];
}

/**
 * Return a copy of `def` with every translatable string replaced by the
 * given locale's overlay where one exists. Ids, values, formulas, units of
 * measure and numeric defaults are never changed, so evaluation results are
 * identical in every language.
 */
export function localizeDefinition(
  def: CalculatorDefinition,
  locale: string,
): CalculatorDefinition {
  const t = getTranslation(def.slug, locale);
  if (!t) return def;

  const localized: CalculatorDefinition = { ...def };
  if (t.title) localized.title = t.title;
  if (t.description) localized.description = t.description;
  if (t.keywords) localized.keywords = t.keywords;
  if (t.formulaText) localized.formulaText = t.formulaText;
  if (t.howItWorks) localized.howItWorks = t.howItWorks;
  if (t.content) localized.content = t.content;

  if (t.inputs) {
    localized.inputs = def.inputs.map((input) => {
      const ti = t.inputs!.find((x) => x.id === input.id);
      if (!ti) return input;
      return {
        ...input,
        label: ti.label ?? input.label,
        placeholder: ti.placeholder ?? input.placeholder,
        options: ti.options ?? input.options,
      };
    });
  }

  if (t.outputs && def.calculation.type === "formula") {
    const outputs = def.calculation.outputs.map((o) => {
      const to = t.outputs!.find((x) => x.id === o.id);
      if (!to) return o;
      return {
        ...o,
        label: to.label ?? o.label,
        unit: to.unit ?? o.unit,
        bands: to.bands ?? o.bands,
      };
    });
    localized.calculation = { ...def.calculation, outputs };
  }

  if (t.units && def.calculation.type === "unit-conversion") {
    const units: Record<string, { label: string; factor: number }> = {};
    for (const [key, u] of Object.entries(def.calculation.units)) {
      units[key] = { ...u, label: t.units![key] ?? u.label };
    }
    localized.calculation = { ...def.calculation, units };
  }

  return localized;
}

/** Localize a whole list of definitions (titles in lists/search included). */
export function localizeCalculators(
  defs: CalculatorDefinition[],
  locale: string,
): CalculatorDefinition[] {
  if (!locale || locale === "en") return defs;
  return defs.map((d) => localizeDefinition(d, locale));
}
