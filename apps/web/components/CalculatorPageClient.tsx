"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { CalculatorDefinition } from "@zen-calculator/calculators";
import CalculatorForm from "@/components/CalculatorForm";
import CalculatorCard from "@/components/CalculatorCard";
import { categoryToSlug } from "@/lib/categories";

export default function CalculatorPageClient({
  def,
  related,
}: {
  def: CalculatorDefinition;
  related: CalculatorDefinition[];
}) {
  const { t } = useTranslation();

  return (
    <div>
      <nav className="text-sm text-ink/50" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-sage-700">
          {t("nav.home")}
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/category/${categoryToSlug(def.category)}`}
          className="hover:text-sage-700"
        >
          {t(`categories.${def.category}`)}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">{def.title}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
        {def.title}
      </h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink/60">
        {def.description}
      </p>

      <div className="mt-8">
        <CalculatorForm def={def} />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {def.formulaText ? (
          <section className="rounded-2xl border border-sage-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-ink">
              {t("sections.formula")}
            </h2>
            <p className="mt-2 rounded-xl bg-sage-100 px-4 py-3 font-mono text-sm text-sage-800">
              {def.formulaText}
            </p>
          </section>
        ) : null}
        <section className="rounded-2xl border border-sage-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-ink">
            {t("sections.howItWorks")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            {def.howItWorks}
          </p>
        </section>
      </div>

      {related.length > 0 ? (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-ink">
            {t("sections.relatedCalculators")}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((d) => (
              <CalculatorCard key={d.slug} def={d} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
