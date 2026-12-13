"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  searchCalculators,
  type CalculatorDefinition,
  type Category,
} from "@zen-calculator/calculators";
import CalculatorCard from "@/components/CalculatorCard";
import CalculatorGrid from "@/components/CalculatorGrid";
import CategoryGrid from "@/components/CategoryGrid";
import { useLocaleLoadVersion } from "@/lib/locale-loader";

const QUICK_SEARCHES = ["BMI", "Loan EMI", "Mortgage", "Percentage", "Age"];

/**
 * Homepage: hero with live search, category grid, popular grid and the full
 * list. When a search query is active, the grids are replaced by the live
 * filtered results (matched across title, description, keywords, category).
 */
export default function HomeClient({
  calculators,
  categories,
  popular,
}: {
  calculators: CalculatorDefinition[];
  categories: Category[];
  popular: CalculatorDefinition[];
}) {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState("");
  // Recompute search results when a lazy locale load lands.
  const localeLoadVersion = useLocaleLoadVersion();

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const def of calculators) {
      map[def.category] = (map[def.category] ?? 0) + 1;
    }
    return map;
  }, [calculators]);

  const searching = query.trim().length > 0;
  const results = useMemo(
    () => (searching ? searchCalculators(query.trim(), i18n.language) : []),
    [searching, query, i18n.language, localeLoadVersion],
  );

  return (
    <>
      <section className="relative overflow-hidden rounded-4xl border border-sage-200/70 dark:border-white/10 bg-gradient-to-br from-sage-100 dark:from-night-700 via-mist dark:via-night-800 to-cream dark:to-night-900 px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
        <div
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-sage-300/40 dark:bg-sage-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-sage-400/30 dark:bg-sage-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="mx-auto w-fit rounded-full border border-sage-300/70 dark:border-white/15 bg-white/80 dark:bg-night-800/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-sage-700 dark:text-sage-300 shadow-sm">
            {calculators.length} {t("misc.calculators")} · {t("misc.freeForever")}
          </p>
          <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink dark:text-parchment sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/60 dark:text-parchment/60 sm:text-lg">
            {t("hero.subtitle")}
          </p>
          <div className="relative mx-auto mt-8 max-w-xl">
            <svg
              className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40 dark:text-parchment/40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("hero.searchPlaceholder")}
              aria-label={t("hero.searchPlaceholder")}
              className="w-full rounded-full border border-sage-200 dark:border-white/10 bg-white dark:bg-night-800 py-4 pl-12 pr-5 text-base text-ink dark:text-parchment shadow-lift outline-none placeholder:text-ink/40 dark:placeholder:text-parchment/40 focus:border-sage-400 dark:focus:border-sage-500 focus:shadow-glow"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink/40 dark:text-parchment/40">
              {t("misc.try")}:
            </span>
            {QUICK_SEARCHES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuery(q)}
                className="rounded-full border border-sage-300/70 dark:border-white/15 bg-white/80 dark:bg-night-800/80 px-3.5 py-1.5 text-xs font-semibold text-sage-700 dark:text-sage-300 shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:hover:bg-night-800 hover:shadow-card"
              >
                {q}
              </button>
            ))}
          </div>
          <dl className="mx-auto mt-9 flex max-w-md items-center justify-center gap-6 text-center sm:gap-10">
            <div>
              <dt className="sr-only">{t("misc.calculators")}</dt>
              <dd className="text-2xl font-extrabold text-ink dark:text-parchment">{calculators.length}</dd>
              <dd className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-parchment/50">
                {t("misc.calculators")}
              </dd>
            </div>
            <div className="h-10 w-px bg-sage-300/70 dark:bg-sage-700/60" aria-hidden="true" />
            <div>
              <dt className="sr-only">{t("nav.categories")}</dt>
              <dd className="text-2xl font-extrabold text-ink dark:text-parchment">{categories.length}</dd>
              <dd className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-parchment/50">
                {t("nav.categories")}
              </dd>
            </div>
            <div className="h-10 w-px bg-sage-300/70 dark:bg-sage-700/60" aria-hidden="true" />
            <div>
              <dt className="sr-only">{t("misc.languages")}</dt>
              <dd className="text-2xl font-extrabold text-ink dark:text-parchment">20</dd>
              <dd className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-parchment/50">
                {t("misc.languages")}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {searching ? (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-ink dark:text-parchment">
            {results.length} {t("misc.resultsFor")} “{query.trim()}”
          </h2>
          {results.length > 0 ? (
            <div className="mt-6">
              {/* Keyed by query so a new search resets to the first page. */}
              <CalculatorGrid key={query.trim()} items={results} />
            </div>
          ) : (
            <p className="mt-4 rounded-2xl border border-sage-200 dark:border-white/10 bg-white dark:bg-night-800 p-6 text-sm text-ink/60 dark:text-parchment/60">
              {t("misc.noResults")}
            </p>
          )}
        </section>
      ) : (
        <>
          <section id="categories" className="mt-14 scroll-mt-24">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-600 dark:text-sage-300">
                  {t("misc.browseBy")}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink dark:text-parchment">
                  {t("nav.categories")}
                </h2>
              </div>
            </div>
            <div className="mt-6">
              <CategoryGrid categories={categories} counts={counts} />
            </div>
          </section>

          <section id="popular" className="mt-14 scroll-mt-24">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-600 dark:text-sage-300">
              {t("misc.mostUsed")}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink dark:text-parchment">
              {t("sections.popularCalculators")}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((def) => (
                <CalculatorCard key={def.slug} def={def} />
              ))}
            </div>
          </section>

          <section className="mt-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-600 dark:text-sage-300">
              {t("misc.everything")}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink dark:text-parchment">
              {t("sections.allCalculators")}
            </h2>
            <div className="mt-6">
              <CalculatorGrid items={calculators} />
            </div>
          </section>
        </>
      )}
    </>
  );
}
