"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { categories } from "@zen-calculator/calculators";
import { categoryToSlug } from "@/lib/categories";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-sage-800 text-sage-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">{t("siteName")}</p>
          <p className="mt-2 text-sm leading-relaxed text-sage-200">
            {t("tagline")}
          </p>
          <p className="mt-2 text-sm text-sage-300">{t("footer.tagline")}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sage-300">
            {t("nav.categories")}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c}>
                <Link
                  href={`/category/${categoryToSlug(c)}`}
                  className="hover:text-white"
                >
                  {t(`categories.${c}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sage-300">
            {t("siteName")}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-sage-200">
            {t("footer.text")}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                {t("nav.home")}
              </Link>
            </li>
            <li>
              <Link href="/#popular" className="hover:text-white">
                {t("nav.popular")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-sage-700 py-4 text-center text-xs text-sage-300">
        © {year} {t("siteName")}
      </div>
    </footer>
  );
}
