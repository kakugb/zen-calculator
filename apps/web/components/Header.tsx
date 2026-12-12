"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { searchCalculators } from "@zen-calculator/calculators";
import { SUPPORTED_LOCALES, changeLanguage } from "@/lib/i18n";

export default function Header() {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const results = query.trim() ? searchCalculators(query.trim()).slice(0, 8) : [];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-sage-200 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:flex-nowrap">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-500 text-lg font-bold text-white">
            Z
          </span>
          <span className="text-lg font-bold tracking-tight text-ink">
            {t("siteName")}
          </span>
        </Link>

        <nav className="order-3 flex w-full items-center gap-4 text-sm font-medium text-ink/80 sm:order-2 sm:w-auto">
          <Link href="/" className="hover:text-sage-700">
            {t("nav.home")}
          </Link>
          <Link href="/#categories" className="hover:text-sage-700">
            {t("nav.categories")}
          </Link>
          <Link href="/#popular" className="hover:text-sage-700">
            {t("nav.popular")}
          </Link>
        </nav>

        <div className="relative order-2 ml-auto w-full sm:w-64" ref={boxRef}>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            placeholder={t("search.placeholder")}
            aria-label={t("search.placeholder")}
            className="w-full rounded-full border border-sage-200 bg-white px-4 py-2 text-sm text-ink outline-none placeholder:text-ink/40 focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
          />
          {open && results.length > 0 && (
            <ul className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-lg">
              {results.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/${d.slug}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                    className="block px-4 py-2.5 text-sm hover:bg-sage-100"
                  >
                    <span className="block font-medium text-ink">{d.title}</span>
                    <span className="block truncate text-xs text-ink/50">
                      {d.category} — {d.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <label className="order-4 flex shrink-0 items-center gap-1 text-sm">
          <span className="sr-only">Language</span>
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            aria-label="Language"
            className="cursor-pointer rounded-full border border-sage-200 bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:border-sage-500"
          >
            {SUPPORTED_LOCALES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}
