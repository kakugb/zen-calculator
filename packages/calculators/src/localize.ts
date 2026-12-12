/**
 * Locale-aware calculator content.
 *
 * English definitions are the source of truth. Per-locale translation
 * overlays live in `./locales/<lng>/<slug>.json` and are merged onto the
 * English definition by `localizeDefinition()`. Any field missing from an
 * overlay falls back to English, so a locale can be shipped incrementally
 * and other locales stay on English until translated.
 */
import type {
  CalculatorDefinition,
  CalculatorTranslation,
} from "./types";
import { urTranslations } from "./locales/ur";

/** Locales with calculator-content overlays (not just UI chrome). */
export const CONTENT_LOCALES = ["ur"] as const;

const TRANSLATIONS: Record<string, Record<string, CalculatorTranslation>> = {
  ur: urTranslations,
};

/** Raw overlay for one calculator, or undefined when untranslated. */
export function getTranslation(
  slug: string,
  locale: string,
): CalculatorTranslation | undefined {
  if (!locale || locale === "en") return undefined;
  return TRANSLATIONS[locale]?.[slug];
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
