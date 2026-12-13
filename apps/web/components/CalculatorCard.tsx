"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  localizeDefinition,
  type CalculatorDefinition,
} from "@zen-calculator/calculators";
import { useLocaleLoadVersion } from "@/lib/locale-loader";

export default function CalculatorCard({ def }: { def: CalculatorDefinition }) {
  const { t, i18n } = useTranslation();
  // Recompute when a lazy locale load lands (see lib/locale-loader.ts).
  const localeLoadVersion = useLocaleLoadVersion();
  // Card titles/descriptions follow the active language (English fallback).
  const localized = useMemo(
    () => localizeDefinition(def, i18n.language),
    [def, i18n.language, localeLoadVersion],
  );
  const { category, title, description, slug } = localized;
  return (
    <Link
      href={`/${slug}`}
      className="group relative flex flex-col rounded-3xl border border-sage-200/70 dark:border-white/10 bg-white dark:bg-night-800 p-5 shadow-card transition hover:-translate-y-1 hover:border-sage-300 dark:hover:border-white/15 hover:shadow-lift"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="w-fit rounded-full bg-sage-100 dark:bg-sage-900 px-2.5 py-1 text-xs font-bold text-sage-700 dark:text-sage-300">
          {t(`categories.${category}`)}
        </span>
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage-100 dark:bg-sage-900 text-sm text-sage-700 dark:text-sage-300 opacity-0 transition group-hover:opacity-100"
          aria-hidden="true"
        >
          →
        </span>
      </span>
      <span className="mt-3 text-base font-bold leading-snug text-ink dark:text-parchment group-hover:text-sage-700 dark:group-hover:text-sage-300">
        {title}
      </span>
      <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink/60 dark:text-parchment/60">
        {description}
      </span>
    </Link>
  );
}
