"use client";

import { useTranslation } from "react-i18next";
import type { CalculatorContent as Content } from "@zen-calculator/calculators";

/**
 * Renders the long-form article for a calculator: introduction, how to use,
 * formula explained in plain words, worked examples, FAQs and tips.
 * Content is English; section headings use i18n with English fallback.
 * Returns null when a definition has no content yet.
 */
export default function CalculatorContent({ content }: { content?: Content }) {
  const { t } = useTranslation();
  if (!content) return null;

  return (
    <article className="mt-14 rounded-3xl border border-sage-200/80 dark:border-white/10 bg-white dark:bg-night-800 p-6 shadow-[0_2px_24px_-8px_rgba(51,72,49,0.18)] sm:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage-600 dark:text-sage-300">
        {t("sections.about")}
      </p>

      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/75 dark:text-parchment/75">
        {content.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <h2 className="mt-10 flex items-center gap-3 text-xl font-bold tracking-tight text-ink dark:text-parchment">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-bold text-sage-700 dark:text-sage-300">
          1
        </span>
        {t("sections.howToUse")}
      </h2>
      <ol className="mt-4 space-y-3">
        {content.howToUse.map((step, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink/75 dark:text-parchment/75">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-500 text-xs font-bold text-white">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 flex items-center gap-3 text-xl font-bold tracking-tight text-ink dark:text-parchment">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-bold text-sage-700 dark:text-sage-300">
          2
        </span>
        {t("sections.formulaExplained")}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/75 dark:text-parchment/75">
        {content.formula.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <h2 className="mt-10 flex items-center gap-3 text-xl font-bold tracking-tight text-ink dark:text-parchment">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-bold text-sage-700 dark:text-sage-300">
          3
        </span>
        {t("sections.examples")}
      </h2>
      <div className="mt-4 space-y-4">
        {content.examples.map((ex, i) => (
          <div
            key={i}
            className="rounded-2xl border border-sage-200/70 dark:border-white/10 bg-cream dark:bg-night-900 p-5"
          >
            <h3 className="text-[15px] font-bold text-ink dark:text-parchment">{ex.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75 dark:text-parchment/75">
              {ex.text}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 flex items-center gap-3 text-xl font-bold tracking-tight text-ink dark:text-parchment">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-bold text-sage-700 dark:text-sage-300">
          4
        </span>
        {t("sections.faqs")}
      </h2>
      <dl className="mt-4 divide-y divide-sage-200/70 dark:divide-white/10">
        {content.faqs.map((faq, i) => (
          <div key={i} className="py-4 first:pt-0 last:pb-0">
            <dt className="text-[15px] font-bold text-ink dark:text-parchment">{faq.question}</dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/75 dark:text-parchment/75">
              {faq.answer}
            </dd>
          </div>
        ))}
      </dl>

      {content.tips && content.tips.length > 0 ? (
        <>
          <h2 className="mt-10 flex items-center gap-3 text-xl font-bold tracking-tight text-ink dark:text-parchment">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-100 dark:bg-sage-900 text-sm font-bold text-sage-700 dark:text-sage-300">
              5
            </span>
            {t("sections.tips")}
          </h2>
          <div className="mt-4 space-y-4 rounded-2xl bg-sage-100/70 dark:bg-sage-900/60 p-5 text-[15px] leading-relaxed text-ink/75 dark:text-parchment/75">
            {content.tips.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </>
      ) : null}
    </article>
  );
}
