"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { CalculatorDefinition, Category } from "@zen-calculator/calculators";
import CalculatorCard from "@/components/CalculatorCard";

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
        className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-ink/50"
        aria-label="Breadcrumb"
      >
        <Link
          href="/"
          className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-sage-200/70 transition hover:text-sage-700"
        >
          {t("nav.home")}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="rounded-full bg-sage-100 px-3 py-1 font-semibold text-sage-800">
          {t(`categories.${category}`)}
        </span>
      </nav>

      <section className="relative mt-6 overflow-hidden rounded-4xl border border-sage-200/70 bg-gradient-to-br from-sage-100 via-mist to-cream px-6 py-10 shadow-card sm:px-10">
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-sage-300/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {t(`categories.${category}`)}
          </h1>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-ink/60">
            {calculators.length} {t("misc.inCategory")}{" "}
            {t(`categories.${category}`).toLowerCase()} —{" "}
            {t("misc.freeForever")}.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-sage-700 shadow-sm">
            {calculators.length} {t("misc.calculators")}
          </p>
        </div>
      </section>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {calculators.map((def) => (
          <CalculatorCard key={def.slug} def={def} />
        ))}
      </div>

      <p className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-sage-300 bg-white px-5 py-2.5 text-sm font-bold text-sage-700 shadow-sm transition hover:bg-sage-50"
        >
          ← {t("misc.backHome")}
        </Link>
      </p>
    </div>
  );
}
