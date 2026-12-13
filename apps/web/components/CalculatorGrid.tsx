"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { CalculatorDefinition } from "@zen-calculator/calculators";
import CalculatorCard from "@/components/CalculatorCard";

/** Calculators revealed per "Show more" click. */
export const GRID_PAGE_SIZE = 24;

/**
 * Calculator card grid with "Show more" pagination: the first page renders
 * immediately, each click reveals one more page below, with a counter and
 * a slim progress track. Parents reset pagination by changing the React
 * `key` (e.g. a new search query or category remounts the grid).
 */
export default function CalculatorGrid({
  items,
}: {
  items: CalculatorDefinition[];
}) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(GRID_PAGE_SIZE);

  const shown = Math.min(visible, items.length);
  const hasMore = shown < items.length;
  const expanded = visible > GRID_PAGE_SIZE;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, shown).map((def) => (
          <CalculatorCard key={def.slug} def={def} />
        ))}
      </div>

      {items.length > GRID_PAGE_SIZE && (
        <div className="mt-10 flex flex-col items-center gap-3.5">
          <p
            className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45 dark:text-parchment/45"
            aria-live="polite"
          >
            {t("misc.showingOf", { shown, total: items.length })}
          </p>
          <div
            className="h-1.5 w-44 overflow-hidden rounded-full bg-sage-200/70 dark:bg-white/10"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-sage-400 to-sage-600 transition-all duration-500 ease-out"
              style={{ width: `${(shown / items.length) * 100}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {hasMore && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + GRID_PAGE_SIZE)}
                aria-expanded={expanded}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 px-7 py-3 text-sm font-bold text-white shadow-lift transition duration-200 hover:-translate-y-0.5 hover:shadow-glow active:translate-y-0 active:scale-[0.98]"
              >
                {t("buttons.showMore")}
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            )}
            {expanded && (
              <button
                type="button"
                onClick={() => setVisible(GRID_PAGE_SIZE)}
                aria-expanded={true}
                className="group inline-flex items-center gap-2 rounded-full border border-sage-300 dark:border-white/15 bg-white dark:bg-night-800 px-6 py-3 text-sm font-bold text-sage-700 dark:text-sage-300 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-sage-50 dark:hover:bg-night-700 active:translate-y-0 active:scale-[0.98]"
              >
                {t("buttons.showLess")}
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m18 15-6-6-6 6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
