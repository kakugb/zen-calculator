"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { searchCalculators } from "@zen-calculator/calculators";
import { SUPPORTED_LOCALES, changeLanguage, flagSrc } from "@/lib/i18n";
import { useLocaleLoadVersion } from "@/lib/locale-loader";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const { t, i18n } = useTranslation();
  // Re-render (and re-search) when a lazy locale load lands.
  useLocaleLoadVersion();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  // True while the newly picked language's content chunk is downloading;
  // the UI language only switches once it is ready (see changeLanguage).
  const [switching, setSwitching] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const results = query.trim()
    ? searchCalculators(query.trim(), i18n.language).slice(0, 8)
    : [];
  const currentLocale =
    SUPPORTED_LOCALES.find((l) => l.code === i18n.language) ?? SUPPORTED_LOCALES[0];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node))
        setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-sage-200/70 dark:border-white/10 bg-cream/90 dark:bg-night-900/90 shadow-[0_1px_12px_-6px_rgba(51,72,49,0.25)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3 sm:flex-nowrap sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-sage-500 to-sage-800 text-xl font-extrabold text-white shadow-card transition group-hover:shadow-lift">
            Z
          </span>
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-ink dark:text-parchment">
              {t("siteName")}
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-[0.14em] text-sage-600 dark:text-sage-300 sm:block">
              {t("tagline")}
            </span>
          </span>
        </Link>

        <nav className="order-3 flex w-full items-center gap-1 text-sm font-semibold text-ink/70 dark:text-parchment/70 sm:order-2 sm:w-auto sm:pl-2">
          <Link
            href="/"
            className="rounded-full px-3 py-1.5 transition hover:bg-sage-100 dark:hover:bg-sage-900 hover:text-sage-800 dark:hover:text-sage-200"
          >
            {t("nav.home")}
          </Link>
          <Link
            href="/#categories"
            className="rounded-full px-3 py-1.5 transition hover:bg-sage-100 dark:hover:bg-sage-900 hover:text-sage-800 dark:hover:text-sage-200"
          >
            {t("nav.categories")}
          </Link>
          <Link
            href="/#popular"
            className="rounded-full px-3 py-1.5 transition hover:bg-sage-100 dark:hover:bg-sage-900 hover:text-sage-800 dark:hover:text-sage-200"
          >
            {t("nav.popular")}
          </Link>
        </nav>

        <div className="relative order-2 ml-auto w-full sm:w-72" ref={boxRef}>
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40 dark:text-parchment/40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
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
            className="w-full rounded-full border border-sage-200 dark:border-white/10 bg-white dark:bg-night-800 py-2.5 pl-10 pr-4 text-sm text-ink dark:text-parchment shadow-sm outline-none placeholder:text-ink/40 dark:placeholder:text-parchment/40 focus:border-sage-400 dark:focus:border-sage-500 focus:shadow-glow"
          />
          {open && results.length > 0 && (
            <ul className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-sage-200/80 dark:border-white/10 bg-white dark:bg-night-800 shadow-lift">
              {results.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/${d.slug}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                    className="block px-4 py-2.5 text-sm transition hover:bg-sage-50 dark:hover:bg-night-700"
                  >
                    <span className="block font-semibold text-ink dark:text-parchment">{d.title}</span>
                    <span className="block truncate text-xs text-ink/50 dark:text-parchment/50">
                      {d.category} — {d.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="order-4 shrink-0">
          <ThemeToggle />
        </div>

        <div className="relative order-5 shrink-0" ref={langRef}>
          <button
            type="button"
            disabled={switching}
            onClick={() => setLangOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            aria-label="Choose language"
            className={`flex items-center gap-2 rounded-full border bg-white dark:bg-night-800 py-2 pl-3 pr-2.5 text-sm font-semibold text-ink dark:text-parchment shadow-sm transition hover:border-sage-400 dark:hover:border-sage-500 hover:shadow-card ${
              langOpen ? "border-sage-400 dark:border-sage-500 shadow-glow" : "border-sage-200 dark:border-white/10"
            } ${switching ? "opacity-70" : ""}`}
          >
            <img
              src={flagSrc(currentLocale)}
              alt=""
              aria-hidden="true"
              className="h-3.5 w-5 shrink-0 rounded-[3px] object-cover ring-1 ring-black/10 dark:ring-white/15"
            />
            <span className="hidden sm:inline">{currentLocale.label}</span>
            {switching ? (
              <span
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-sage-300 dark:border-white/15 border-t-sage-700 dark:border-t-sage-300"
                aria-label="Loading language"
              />
            ) : (
              <svg
                className={`h-3.5 w-3.5 text-ink/50 dark:text-parchment/50 transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            )}
          </button>

          {langOpen && (
            <div
              role="listbox"
              aria-label="Languages"
              className="absolute end-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-sage-200/80 dark:border-white/10 bg-white dark:bg-night-800 shadow-lift"
            >
              <p className="border-b border-sage-100 dark:border-white/10 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-sage-600 dark:text-sage-300">
                {t("misc.language")}
              </p>
              <ul className="max-h-80 overflow-y-auto py-1.5">
                {SUPPORTED_LOCALES.map((l) => {
                  const active = l.code === i18n.language;
                  return (
                    <li key={l.code} role="option" aria-selected={active}>
                      <button
                        type="button"
                        disabled={switching}
                        onClick={() => {
                          setLangOpen(false);
                          if (switching || l.code === i18n.language) return;
                          setSwitching(true);
                          void changeLanguage(l.code).finally(() =>
                            setSwitching(false),
                          );
                        }}
                        className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition hover:bg-sage-50 dark:hover:bg-night-700 ${
                          active ? "bg-sage-100/70 dark:bg-sage-900/60 font-bold text-sage-800 dark:text-sage-200" : "text-ink dark:text-parchment"
                        }`}
                      >
                        <img
                          src={flagSrc(l)}
                          alt=""
                          aria-hidden="true"
                          className="h-4 w-6 shrink-0 rounded-[3px] object-cover ring-1 ring-black/10 dark:ring-white/15"
                        />
                        <span className="flex-1">{l.label}</span>
                        {active && (
                          <svg
                            className="h-4 w-4 shrink-0 text-sage-600 dark:text-sage-300"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
