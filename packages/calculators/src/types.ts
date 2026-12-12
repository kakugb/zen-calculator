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
