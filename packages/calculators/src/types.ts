/**
 * JSON schema for one calculator definition.
 * Every calculator in Zen Calculator is a single JSON file following this shape.
 * No executable code lives in definitions — formulas are evaluated by the safe
 * expression engine in engine.ts (never eval()).
 */

export type InputType = "number" | "select" | "list" | "date";

export interface SelectOption {
  value: number | string;
  label: string;
}

export interface CalculatorInput {
  id: string;
  label: string;
  type: InputType;
  /** Unit shown next to the input, e.g. "kg", "cm", "%". */
  unit?: string;
  /** Default value when the user has not typed anything. */
  default?: number | string;
  min?: number;
  max?: number;
  step?: number;
  /** Placeholder / hint text, e.g. "70, 80, 90" for list inputs. */
  placeholder?: string;
  /** Only for type "select". */
  options?: SelectOption[];
}

export interface OutputBand {
  /** Band applies when value <= max. Use null for "no upper bound". */
  max: number | null;
  label: string;
}

export interface CalculatorOutput {
  id: string;
  label: string;
  /** Number of decimals to show. Default 2. */
  decimals?: number;
  unit?: string;
  /**
   * Optional expression for this output. It may reference input ids and
   * earlier outputs by id. When omitted, the definition-level expression
   * result is used.
   */
  expression?: string;
  /** For kind "band": derive a category label from another output's value. */
  kind?: "value" | "band";
  /** Output id whose numeric value the bands are evaluated against. */
  source?: string;
  bands?: OutputBand[];
}

export type Calculation =
  | {
      type: "formula";
      /** Safe expression using input ids, e.g. "weight / ((height / 100) * (height / 100))". */
      expression: string;
      outputs: CalculatorOutput[];
    }
  | {
      type: "unit-conversion";
      /** Map of unit key -> factor in the base unit. */
      units: Record<string, { label: string; factor: number }>;
    }
  | {
      type: "temperature";
    };

export type Category =
  | "Finance"
  | "Health"
  | "Math"
  | "Physics"
  | "Construction"
  | "Statistics"
  | "Everyday Life";

/**
 * One worked example: a short title plus the example as flowing text with
 * real numbers and the final result. Every number in the text MUST be
 * verified against the definition's formula before the content is merged.
 */
export interface ContentExample {
  title: string;
  text: string;
}

export interface ContentFaq {
  question: string;
  answer: string;
}

/**
 * Long-form article content for a calculator (~600-800 words in total),
 * rendered on the calculator page below the calculator itself. Sections:
 * intro (what it does), howToUse (one step per string), formula (the
 * formula explained in plain words), examples (2-3 worked examples),
 * faqs (3-5 questions), tips (common uses / practical advice).
 */
export interface CalculatorContent {
  intro: string[];
  howToUse: string[];
  formula: string[];
  examples: ContentExample[];
  faqs: ContentFaq[];
  tips?: string[];
}

export interface CalculatorDefinition {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: Category;
  keywords: string[];
  /** Show on the homepage "Popular" section. */
  popular?: boolean;
  inputs: CalculatorInput[];
  calculation: Calculation;
  /** Human-readable formula, e.g. "BMI = weight (kg) / height (m)^2". */
  formulaText?: string;
  /** Short "how it works" explanation shown on the calculator page. */
  howItWorks: string;
  /**
   * Long-form article content (~600-800 words). Optional in the type so
   * older definitions still load, but every shipped calculator must have it.
   */
  content?: CalculatorContent;
}

export type InputValues = Record<string, number | string | number[]>;

export interface EvaluationResult {
  /** Output id -> computed value (number for values, string for band labels). */
  values: Record<string, number | string>;
  error?: string;
}

/**
 * Per-locale translation overlay for one calculator.
 *
 * Overlays live in `src/locales/<lng>/<slug>.json` (one file per calculator
 * per locale) and are merged onto the English definition by
 * `localizeDefinition()` in localize.ts. English is the fallback: any field
 * missing from an overlay renders in English. Only fields listed here are
 * translatable — ids, values, formulas, units of measure and numeric defaults
 * never change.
 *
 * Translation rules:
 * - Natural, correct target-language prose (never transliteration).
 * - Numbers, units (kg, cm, %, $), formula symbols and Latin acronyms
 *   (BMI, EMI, GPA) stay as-is; translate the words around them.
 * - Worked examples: translate the text, keep every number identical and
 *   re-verify the arithmetic before merging.
 * - `keywords` should include target-language search words AND the Latin
 *   acronym/term when the calculator is known by one (e.g. "BMI").
 */
export interface TranslationInput {
  /** Must match an input id in the English definition. */
  id: string;
  label?: string;
  placeholder?: string;
  /** Full option list with translated labels (values must match English). */
  options?: SelectOption[];
}

export interface TranslationOutput {
  /** Must match an output id in the English definition. */
  id: string;
  label?: string;
  unit?: string;
  /** Band labels; matched to English bands by `max` value. */
  bands?: OutputBand[];
}

export interface CalculatorTranslation {
  title?: string;
  description?: string;
  keywords?: string[];
  inputs?: TranslationInput[];
  outputs?: TranslationOutput[];
  /** Unit labels for unit-conversion calculators, keyed by unit key. */
  units?: Record<string, string>;
  /** Human-readable formula; symbols stay Latin, words translated. */
  formulaText?: string;
  howItWorks?: string;
  /** Full long-form article, same shape as CalculatorContent. */
  content?: CalculatorContent;
}
