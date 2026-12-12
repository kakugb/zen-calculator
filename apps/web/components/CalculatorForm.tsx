"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  evaluateCalculator,
  type CalculatorDefinition,
  type CalculatorOutput,
  type InputValues,
} from "@zen-calculator/calculators";

function defaultValues(def: CalculatorDefinition): Record<string, string> {
  const out: Record<string, string> = {};
  for (const input of def.inputs) {
    out[input.id] = input.default === undefined ? "" : String(input.default);
  }
  return out;
}

function formatNumber(value: number, decimals?: number): string {
  return value.toLocaleString("en-US", {
    maximumFractionDigits: decimals ?? 2,
    minimumFractionDigits: 0,
  });
}

/**
 * Renders a calculator's inputs from its definition and evaluates live as
 * the user types. Works for formula calculators, unit converters and the
 * temperature converter (their fromUnit/toUnit selects come from the
 * definition's own inputs array), plus list and date inputs.
 */
export default function CalculatorForm({ def }: { def: CalculatorDefinition }) {
  const { t } = useTranslation();
  const [values, setValues] = useState<Record<string, string>>(() =>
    defaultValues(def),
  );

  const result = useMemo(
    () => evaluateCalculator(def, values as InputValues),
    [def, values],
  );

  // Outputs declared by the definition (formula calculators). Converters
  // return a single `result` value instead, labelled with the target unit.
  const outputs: CalculatorOutput[] =
    def.calculation.type === "formula"
      ? def.calculation.outputs
      : [
          {
            id: "result",
            label: toUnitLabel(def, values.toUnit) ?? "Result",
            decimals: 4,
          },
        ];

  const hasResults = Object.keys(result.values).length > 0;

  const setValue = (id: string, value: string) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  const reset = () => setValues(defaultValues(def));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form
        className="rounded-2xl border border-sage-200 bg-white p-6 shadow-sm"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="space-y-5">
          {def.inputs.map((input) => (
            <div key={input.id}>
              <label
                htmlFor={`input-${input.id}`}
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                {input.label}
                {input.unit ? (
                  <span className="ml-1 font-normal text-ink/50">
                    ({input.unit})
                  </span>
                ) : null}
              </label>

              {input.type === "number" && (
                <input
                  id={`input-${input.id}`}
                  type="number"
                  inputMode="decimal"
                  step="any"
                  min={input.min}
                  max={input.max}
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValue(input.id, e.target.value)}
                  placeholder={input.placeholder}
                  className="w-full rounded-xl border border-sage-200 bg-cream px-4 py-2.5 text-ink outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
                />
              )}

              {input.type === "select" && (
                <select
                  id={`input-${input.id}`}
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValue(input.id, e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-sage-200 bg-cream px-4 py-2.5 text-ink outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
                >
                  {(input.options ?? []).map((opt) => (
                    <option key={String(opt.value)} value={String(opt.value)}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}

              {input.type === "list" && (
                <input
                  id={`input-${input.id}`}
                  type="text"
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValue(input.id, e.target.value)}
                  placeholder={input.placeholder}
                  className="w-full rounded-xl border border-sage-200 bg-cream px-4 py-2.5 text-ink outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
                />
              )}

              {input.type === "date" && (
                <input
                  id={`input-${input.id}`}
                  type="date"
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValue(input.id, e.target.value)}
                  className="w-full rounded-xl border border-sage-200 bg-cream px-4 py-2.5 text-ink outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            className="rounded-full bg-sage-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-sage-600"
          >
            {t("buttons.calculate")}
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-sage-300 bg-white px-6 py-2.5 text-sm font-semibold text-sage-700 transition hover:bg-sage-100"
          >
            {t("buttons.clear")}
          </button>
        </div>
      </form>

      <div
        className="rounded-2xl border border-sage-200 bg-sage-100 p-6 shadow-sm"
        aria-live="polite"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wide text-sage-700">
          {t("sections.results")}
        </h2>

        {result.error ? (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {result.error}
          </p>
        ) : hasResults ? (
          <dl className="mt-4 space-y-4">
            {outputs.map((output) => {
              const raw = result.values[output.id];
              if (raw === undefined) return null;
              return (
                <div
                  key={output.id}
                  className="rounded-xl bg-white px-4 py-3 shadow-sm"
                >
                  <dt className="text-sm text-ink/60">{output.label}</dt>
                  <dd className="mt-0.5 text-2xl font-bold text-ink">
                    {typeof raw === "number"
                      ? formatNumber(raw, output.decimals)
                      : raw}
                    {output.unit ? (
                      <span className="ml-1.5 text-base font-medium text-ink/50">
                        {output.unit}
                      </span>
                    ) : null}
                  </dd>
                </div>
              );
            })}
          </dl>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            {t("misc.enterValues")}
          </p>
        )}
      </div>
    </div>
  );
}

/** Label of the selected "to" unit, used as the result label for converters. */
function toUnitLabel(
  def: CalculatorDefinition,
  toUnit: string | undefined,
): string | undefined {
  if (!toUnit) return undefined;
  const toInput = def.inputs.find((i) => i.id === "toUnit");
  const option = toInput?.options?.find((o) => String(o.value) === toUnit);
  return option?.label;
}
