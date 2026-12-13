"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

/** localStorage key — keep in sync with the init script in app/layout.tsx. */
export const THEME_STORAGE_KEY = "zen-theme";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

/**
 * Animated day/night toggle: a little sky pill where a sun knob slides
 * across and morphs into a moon while stars fade in (and back again).
 * The iconography is driven purely by the `dark` class, so it is correct
 * before hydration; React state only tracks the theme for the aria-label.
 *
 * First visit follows `prefers-color-scheme` (applied pre-paint by the
 * inline script in app/layout.tsx); an explicit choice is persisted in
 * localStorage and wins from then on.
 */
export default function ThemeToggle() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<Theme | null>(null);
  const animTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Re-apply on mount: the init script sets the class pre-paint, but a
    // hydration mismatch (saved non-English language) can make React
    // discard the server <html> attributes, class included. The branded
    // loading cover hides the page in that case, so this stays invisible.
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    const initial: Theme =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    applyTheme(initial);
    setTheme(initial);
    // Follow live system changes until the user makes an explicit choice.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem(THEME_STORAGE_KEY)) return;
      const next: Theme = e.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };
    media.addEventListener("change", onSystemChange);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.clearTimeout(animTimer.current);
    };
  }, []);

  const toggle = () => {
    const next: Theme =
      document.documentElement.classList.contains("dark") ? "light" : "dark";
    // Cross-fade every surface for the duration of the switch only.
    const root = document.documentElement;
    root.classList.add("theme-anim");
    window.clearTimeout(animTimer.current);
    animTimer.current = window.setTimeout(
      () => root.classList.remove("theme-anim"),
      500,
    );
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode etc. — the toggle still works for this session.
    }
    setTheme(next);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      dir="ltr"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={t(isDark ? "buttons.lightMode" : "buttons.darkMode")}
      title={t(isDark ? "buttons.lightMode" : "buttons.darkMode")}
      className="group relative h-9 w-16 shrink-0 overflow-hidden rounded-full border border-sage-200 bg-gradient-to-r from-amber-100 via-sage-100 to-sage-200 shadow-sm transition duration-300 hover:border-sage-400 hover:shadow-glow active:scale-95 dark:border-white/15 dark:from-night-800 dark:via-sage-950 dark:to-night-700 dark:hover:border-sage-500"
    >
      {/* Stars fade in at night, on the side the moon vacates */}
      <span
        aria-hidden="true"
        className="absolute left-2.5 top-2 h-1 w-1 rounded-full bg-amber-200 opacity-0 transition-opacity delay-150 duration-500 dark:opacity-100"
      />
      <span
        aria-hidden="true"
        className="absolute left-5 top-4 h-[3px] w-[3px] rounded-full bg-white opacity-0 transition-opacity delay-300 duration-500 dark:opacity-90"
      />
      <span
        aria-hidden="true"
        className="absolute left-3.5 top-[22px] h-[3px] w-[3px] rounded-full bg-sage-200 opacity-0 transition-opacity delay-500 duration-500 dark:opacity-80"
      />
      {/* Soft dawn glow on the sun side, gone at night */}
      <span
        aria-hidden="true"
        className="absolute -left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-amber-300/50 blur-md transition-opacity duration-500 dark:opacity-0"
      />

      {/* Sliding knob: sun by day, moon by night */}
      <span
        aria-hidden="true"
        className="absolute left-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 shadow-card transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.45,0.64,1)] group-hover:scale-105 dark:translate-x-7 dark:from-slate-100 dark:to-slate-300"
      >
        {/* Sun — spins away as night falls */}
        <svg
          className="absolute h-5 w-5 text-amber-800 transition duration-500 ease-in-out dark:rotate-90 dark:scale-0 dark:opacity-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19" />
        </svg>
        {/* Moon — swings in to replace it */}
        <svg
          className="absolute h-[18px] w-[18px] -rotate-90 scale-0 text-slate-600 opacity-0 transition duration-500 ease-in-out dark:rotate-0 dark:scale-100 dark:opacity-100"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M20.6 14.2A8.8 8.8 0 1 1 9.8 3.4a7.2 7.2 0 1 0 10.8 10.8Z" />
        </svg>
      </span>
    </button>
  );
}
