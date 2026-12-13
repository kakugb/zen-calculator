"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { categories, getPopularCalculators } from "@zen-calculator/calculators";
import { categoryToSlug } from "@/lib/categories";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const popular = getPopularCalculators().slice(0, 5);

  return (
    <footer className="mt-20 bg-sage-950 text-sage-100 dark:border-t dark:border-white/10 dark:bg-night-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sage-500 to-sage-700 text-base font-extrabold text-white">
              Z
            </span>
            {t("siteName")}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-sage-200/90">
            {t("tagline")}
          </p>
          <p className="mt-2 text-sm text-sage-300/80">{t("footer.tagline")}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-300">
            {t("nav.categories")}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c}>
                <Link
                  href={`/category/${categoryToSlug(c)}`}
                  className="text-sage-100/90 transition hover:text-white hover:underline hover:underline-offset-4"
                >
                  {t(`categories.${c}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-300">
            {t("sections.popularCalculators")}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {popular.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/${d.slug}`}
                  className="text-sage-100/90 transition hover:text-white hover:underline hover:underline-offset-4"
                >
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sage-300">
            {t("siteName")}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-sage-200/90">
            {t("footer.text")}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                href="/"
                className="text-sage-100/90 transition hover:text-white hover:underline hover:underline-offset-4"
              >
                {t("nav.home")}
              </Link>
            </li>
            <li>
              <Link
                href="/#popular"
                className="text-sage-100/90 transition hover:text-white hover:underline hover:underline-offset-4"
              >
                {t("nav.popular")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-sage-300/80 sm:flex-row sm:px-6">
          <span>© {year} {t("siteName")}</span>
          <span>{t("footer.tagline")}</span>
        </div>
      </div>
    </footer>
  );
}
