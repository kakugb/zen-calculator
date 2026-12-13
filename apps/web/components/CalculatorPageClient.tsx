"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  localizeCalculators,
  localizeDefinition,
  type CalculatorDefinition,
} from "@zen-calculator/calculators";
import CalculatorForm from "@/components/CalculatorForm";
import CalculatorCard from "@/components/CalculatorCard";
import CalculatorContent from "@/components/CalculatorContent";
import { categoryToSlug } from "@/lib/categories";
import { useLocaleLoadVersion } from "@/lib/locale-loader";

export default function CalculatorPageClient({
  def,
  related,
}: {
  def: CalculatorDefinition;
  related: CalculatorDefinition[];
}) {
  const { t, i18n } = useTranslation();
  // Recompute when a lazy locale load lands (see lib/locale-loader.ts).
  const localeLoadVersion = useLocaleLoadVersion();

  // Calculator content is locale-aware: the active language's overlay is
  // merged onto the English definition (English fallback when untranslated).
  const localized = useMemo(
    () => localizeDefinition(def, i18n.language),
    [def, i18n.language, localeLoadVersion],
  );
  const localizedRelated = useMemo(
    () => localizeCalculators(related, i18n.language),
    [related, i18n.language, localeLoadVersion],
  );
  const { title, description, formulaText, howItWorks, content } = localized;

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
        <Link
          href={`/category/${categoryToSlug(def.category)}`}
          className="rounded-full bg-white dark:bg-night-800 px-3 py-1 shadow-sm ring-1 ring-sage-200/70 dark:ring-white/10 transition hover:text-sage-700 dark:hover:text-sage-300"
        >
          {t(`categories.${def.category}`)}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="rounded-full bg-sage-100 dark:bg-sage-900 px-3 py-1 font-semibold text-sage-800 dark:text-sage-200">
          {title}
        </span>
      </nav>

      <div className="mt-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-sage-700 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-card">
          {t(`categories.${def.category}`)}
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-ink dark:text-parchment sm:text-[2.75rem]">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/60 dark:text-parchment/60 sm:text-lg">
          {description}
        </p>
      </div>

      <div className="mt-9">
        <CalculatorForm def={localized} />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {formulaText ? (
          <section className="rounded-3xl border border-sage-200/70 dark:border-white/10 bg-white dark:bg-night-800 p-6 shadow-card sm:p-7">
            <h2 className="flex items-center gap-2.5 text-base font-bold text-ink dark:text-parchment">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-extrabold text-sage-700 dark:text-sage-300">
                ƒx
              </span>
              {t("sections.formula")}
            </h2>
            <p className="mt-4 rounded-2xl bg-mist dark:bg-night-800 px-4 py-3.5 font-mono text-sm leading-relaxed text-sage-800 dark:text-sage-200">
              {formulaText}
            </p>
          </section>
        ) : null}
        <section className="rounded-3xl border border-sage-200/70 dark:border-white/10 bg-white dark:bg-night-800 p-6 shadow-card sm:p-7">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-ink dark:text-parchment">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-extrabold text-sage-700 dark:text-sage-300">
              ?
            </span>
            {t("sections.howItWorks")}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/70 dark:text-parchment/70">
            {howItWorks}
          </p>
        </section>
      </div>

      <CalculatorContent content={content} />

      {localizedRelated.length > 0 ? (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink dark:text-parchment">
              {t("sections.relatedCalculators")}
            </h2>
            <Link
              href={`/category/${categoryToSlug(def.category)}`}
              className="hidden text-sm font-bold text-sage-700 dark:text-sage-300 hover:underline sm:block"
            >
              {t("buttons.viewAll")} →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localizedRelated.map((d) => (
              <CalculatorCard key={d.slug} def={d} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
