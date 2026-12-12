"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { Category } from "@zen-calculator/calculators";
import { categoryToSlug } from "@/lib/categories";

export default function CategoryGrid({
  categories,
  counts,
}: {
  categories: Category[];
  counts: Record<string, number>;
}) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category}
          href={`/category/${categoryToSlug(category)}`}
          className="group rounded-2xl border border-sage-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sage-400 hover:shadow-md"
        >
          <span className="block text-base font-semibold text-ink group-hover:text-sage-700">
            {t(`categories.${category}`)}
          </span>
          <span className="mt-1 block text-sm text-ink/50">
            {counts[category] ?? 0} {t("misc.calculators")}
          </span>
        </Link>
      ))}
    </div>
  );
}
