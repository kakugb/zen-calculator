"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { CalculatorDefinition, Category } from "@zen-calculator/calculators";
import CalculatorGrid from "@/components/CalculatorGrid";

export default function CategoryPageClient({
  category,
  calculators,
}: {
  category: Category;
  calculators: CalculatorDefinition[];
}) {
  const { t } = useTranslation();

  return (
    <div>
      <nav
        className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-ink/50 dark:text-parchment/50"
        aria-label="Breadcrumb"
      >
        <Link
          href="/"
          className="rounded-full bg-white dark:bg-night-800 px-3 py-1 shadow-sm ring-1 ring-sage-200/70 dark:ring-white/10 transition hover:text-sage-700 dark:hover:text-sage-300"
        >
          {t("nav.home")}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="rounded-full bg-sage-100 dark:bg-sage-900 px-3 py-1 font-semibold text-sage-800 dark:text-sage-200">
          {t(`categories.${category}`)}
        </span>
      </nav>

      <section className="relative mt-6 overflow-hidden rounded-4xl border border-sage-200/70 dark:border-white/10 bg-gradient-to-br from-sage-100 dark:from-night-700 via-mist dark:via-night-800 to-cream dark:to-night-900 px-6 py-10 shadow-card sm:px-10">
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-sage-300/40 dark:bg-sage-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink dark:text-parchment sm:text-4xl">
            {t(`categories.${category}`)}
          </h1>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-ink/60 dark:text-parchment/60">
            {calculators.length} {t("misc.inCategory")}{" "}
            {t(`categories.${category}`).toLowerCase()} —{" "}
            {t("misc.freeForever")}.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 dark:bg-night-800/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-sage-700 dark:text-sage-300 shadow-sm">
            {calculators.length} {t("misc.calculators")}
          </p>
        </div>
      </section>

      <div className="mt-9">
        {/* Keyed by category so switching categories resets pagination. */}
        <CalculatorGrid key={category} items={calculators} />
      </div>

      <p className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-sage-300 dark:border-white/15 bg-white dark:bg-night-800 px-5 py-2.5 text-sm font-bold text-sage-700 dark:text-sage-300 shadow-sm transition hover:bg-sage-50 dark:hover:bg-night-700"
        >
          ← {t("misc.backHome")}
        </Link>
      </p>
    </div>
  );
}
