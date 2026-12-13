"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { Category } from "@zen-calculator/calculators";
import { categoryToSlug } from "@/lib/categories";

/** Soft tint per category, all inside the sage family. */
const TINTS: Record<Category, string> = {
  Finance: "bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300",
  Health: "bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200",
  Math: "bg-teal-100 dark:bg-teal-500/15 text-teal-800 dark:text-teal-200",
  Physics: "bg-sky-100 dark:bg-sky-500/15 text-sky-800 dark:text-sky-200",
  Construction: "bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200",
  Statistics: "bg-violet-100 dark:bg-violet-500/15 text-violet-800 dark:text-violet-200",
  "Everyday Life": "bg-rose-100 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200",
};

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
          className="group relative overflow-hidden rounded-3xl border border-sage-200/70 dark:border-white/10 bg-white dark:bg-night-800 p-5 shadow-card transition hover:-translate-y-1 hover:border-sage-300 dark:hover:border-white/15 hover:shadow-lift"
        >
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-extrabold ${TINTS[category]}`}
            aria-hidden="true"
          >
            {category.charAt(0)}
          </span>
          <span className="mt-4 block text-base font-bold text-ink dark:text-parchment group-hover:text-sage-700 dark:group-hover:text-sage-300">
            {t(`categories.${category}`)}
          </span>
          <span className="mt-1 block text-sm text-ink/50 dark:text-parchment/50">
            {counts[category] ?? 0} {t("misc.calculators")}
          </span>
          <span
            className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300 opacity-0 transition group-hover:opacity-100"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
      ))}
    </div>
  );
}
