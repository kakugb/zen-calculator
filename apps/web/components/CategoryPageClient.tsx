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
      <nav className="text-sm text-ink/50" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-sage-700">
          {t("nav.home")}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">{t(`categories.${category}`)}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
        {t(`categories.${category}`)}
      </h1>
      <p className="mt-2 text-base text-ink/60">
        {calculators.length} {t("misc.inCategory")}{" "}
        {t(`categories.${category}`)}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {calculators.map((def) => (
          <CalculatorCard key={def.slug} def={def} />
        ))}
      </div>

      <p className="mt-8">
        <Link href="/" className="text-sm font-medium text-sage-700 hover:underline">
          ← {t("misc.backHome")}
        </Link>
      </p>
    </div>
  );
}
