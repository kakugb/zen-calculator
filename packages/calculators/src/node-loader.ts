/**
 * Node.js locale loader for the calculators package.
 *
 * Requires the compiled per-locale registry from `dist` (plain Node
 * `require`, so it works in CommonJS). Used by the NestJS API, which
 * registers it via `setLocaleLoader()` and preloads every locale at
 * startup. Must NOT be imported by the web app: the registry files
 * would end up in the client bundle.
 */
import type { CalculatorTranslation } from "./types";
import { CONTENT_LOCALES } from "./localize";

export async function loadLocaleFromDist(
  locale: string,
): Promise<Record<string, CalculatorTranslation>> {
  if (!(CONTENT_LOCALES as readonly string[]).includes(locale)) {
    throw new Error(`No locale registry for "${locale}"`);
  }
  const mod = await import(`./locales/${locale}`);
  const translations = (mod as Record<string, unknown>)[
    `${locale}Translations`
  ] as Record<string, CalculatorTranslation> | undefined;
  if (!translations) {
    throw new Error(
      `Locale registry "./locales/${locale}" has no "${locale}Translations" export`,
    );
  }
  return translations;
}
