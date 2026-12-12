"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  searchCalculators,
  type CalculatorDefinition,
  type Category,
} from "@zen-calculator/calculators";
import CalculatorCard from "@/components/CalculatorCard";
import CategoryGrid from "@/components/CategoryGrid";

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
  const { t } = useTranslation();
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const def of calculators) {
      map[def.category] = (map[def.category] ?? 0) + 1;
    }
    return map;
  }, [calculators]);

  const searching = query.trim().length > 0;
  const results = useMemo(
    () => (searching ? searchCalculators(query.trim()) : []),
    [searching, query],
  );

  return (
    <>
      <section className="rounded-3xl bg-sage-100 px-6 py-12 text-center sm:px-12 sm:py-16">
        <h1 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {t("hero.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink/60">
          {t("hero.subtitle")}
        </p>
        <div className="mx-auto mt-8 max-w-xl">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("hero.searchPlaceholder")}
            aria-label={t("hero.searchPlaceholder")}
            className="w-full rounded-full border border-sage-200 bg-white px-5 py-3.5 text-base text-ink shadow-sm outline-none placeholder:text-ink/40 focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
          />
        </div>
      </section>

      {searching ? (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-ink">
            {results.length} {t("misc.resultsFor")} “{query.trim()}”
          </h2>
          {results.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((def) => (
                <CalculatorCard key={def.slug} def={def} />
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-2xl border border-sage-200 bg-white p-6 text-sm text-ink/60">
              {t("misc.noResults")}
            </p>
          )}
        </section>
      ) : (
        <>
          <section id="categories" className="mt-12 scroll-mt-24">
            <h2 className="text-xl font-bold text-ink">{t("nav.categories")}</h2>
            <div className="mt-6">
              <CategoryGrid categories={categories} counts={counts} />
            </div>
          </section>

          <section id="popular" className="mt-12 scroll-mt-24">
            <h2 className="text-xl font-bold text-ink">
              {t("sections.popularCalculators")}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((def) => (
                <CalculatorCard key={def.slug} def={def} />
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-bold text-ink">
              {t("sections.allCalculators")}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {calculators.map((def) => (
                <CalculatorCard key={def.slug} def={def} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
