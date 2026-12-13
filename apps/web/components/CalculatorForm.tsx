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

const INPUT_CLASS =
  "w-full rounded-2xl border border-sage-200 dark:border-white/10 bg-white dark:bg-night-900 px-4 py-3 text-[15px] text-ink dark:text-parchment shadow-sm outline-none transition placeholder:text-ink/40 dark:placeholder:text-parchment/40 focus:border-sage-400 dark:focus:border-sage-500 focus:shadow-glow";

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
  const [primary, ...secondary] = outputs;

  const setValue = (id: string, value: string) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  const reset = () => setValues(defaultValues(def));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-5">
      <form
        className="rounded-3xl border border-sage-200/70 dark:border-white/10 bg-white dark:bg-night-800 p-6 shadow-card sm:p-7 lg:col-span-3"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="space-y-5">
          {def.inputs.map((input) => (
            <div key={input.id}>
              <label
                htmlFor={`input-${input.id}`}
                className="mb-1.5 block text-sm font-bold text-ink dark:text-parchment"
              >
                {input.label}
                {input.unit ? (
                  <span className="ml-1.5 rounded-full bg-sage-100 dark:bg-sage-900 px-2 py-0.5 text-xs font-semibold text-sage-700 dark:text-sage-300">
                    {input.unit}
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
                  className={INPUT_CLASS}
                />
              )}

              {input.type === "select" && (
                <select
                  id={`input-${input.id}`}
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValue(input.id, e.target.value)}
                  className={`${INPUT_CLASS} cursor-pointer`}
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
                  className={INPUT_CLASS}
                />
              )}

              {input.type === "date" && (
                <input
                  id={`input-${input.id}`}
                  type="date"
                  value={values[input.id] ?? ""}
                  onChange={(e) => setValue(input.id, e.target.value)}
                  className={INPUT_CLASS}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-7 flex gap-3">
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-sage-600 to-sage-800 px-7 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            {t("buttons.calculate")}
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-sage-300 dark:border-white/15 bg-white dark:bg-night-800 px-7 py-3 text-sm font-bold text-sage-700 dark:text-sage-300 transition hover:bg-sage-50 dark:hover:bg-night-700"
          >
            {t("buttons.clear")}
          </button>
        </div>
      </form>

      <div
        className="overflow-hidden rounded-3xl bg-gradient-to-br from-sage-700 via-sage-800 to-sage-950 p-6 text-white shadow-lift dark:from-sage-800 dark:via-sage-900 dark:to-night-950 dark:ring-1 dark:ring-white/10 sm:p-7 lg:col-span-2 lg:sticky lg:top-24"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sage-200">
            {t("sections.results")}
          </h2>
          <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sage-100">
            <span className="live-dot relative h-2 w-2 rounded-full bg-sage-300" />
            {t("misc.live")}
          </span>
        </div>

        {result.error ? (
          <p className="mt-5 rounded-2xl border border-red-300/40 bg-red-500/20 px-4 py-3 text-sm text-red-100">
            {result.error}
          </p>
        ) : hasResults && primary ? (
          <div className="mt-5">
            <div className="rounded-2xl bg-white/[0.08] p-5 ring-1 ring-white/10">
              <p className="text-sm font-medium text-sage-200">{primary.label}</p>
              <p className="mt-1.5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {typeof result.values[primary.id] === "number"
                  ? formatNumber(
                      result.values[primary.id] as number,
                      primary.decimals,
                    )
                  : result.values[primary.id]}
                {primary.unit ? (
                  <span className="ml-2 text-xl font-semibold text-sage-200">
                    {primary.unit}
                  </span>
                ) : null}
              </p>
            </div>

            {secondary.length > 0 && (
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {secondary.map((output) => {
                  const raw = result.values[output.id];
                  if (raw === undefined) return null;
                  return (
                    <div
                      key={output.id}
                      className="rounded-2xl bg-white/[0.08] px-4 py-3.5 ring-1 ring-white/10"
                    >
                      <dt className="text-xs font-medium text-sage-200">
                        {output.label}
                      </dt>
                      <dd className="mt-1 text-xl font-bold text-white">
                        {typeof raw === "number"
                          ? formatNumber(raw, output.decimals)
                          : raw}
                        {output.unit ? (
                          <span className="ml-1.5 text-sm font-semibold text-sage-200">
                            {output.unit}
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}
          </div>
        ) : (
          <p className="mt-5 text-sm leading-relaxed text-sage-100/80">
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
