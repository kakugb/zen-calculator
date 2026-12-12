# Zen Calculator — Locales

The web app ships 20 locales under `public/locales/<lng>/common.json`,
loaded client-side with i18next (`lib/i18n.ts`). The language switcher in the
header switches language client-side and persists the choice in
`localStorage` under the key `zen-lng` (default `en`). `fallbackLng` is
`'en'`, so any missing key falls back to English.

## Fully translated (UI chrome + all strings)

| Locale | Code | Notes |
| ------ | ---- | ----- |
| English | `en` | Source language. |
| Urdu | `ur` | Full translation, including site name, tagline, hero copy, footer and all section labels. RTL. |

## UI-chrome-only (short standard UI words)

These 18 locales translate the same short UI strings — nav, search
placeholder, hero title/subtitle, buttons, category names, footer text and
section headings — to the best of our ability. No long prose is invented in
these languages.

`hi` (Hindi), `ar` (Arabic, RTL), `es` (Spanish), `fr` (French),
`de` (German), `tr` (Turkish), `pt` (Portuguese), `ru` (Russian),
`zh` (Chinese), `ja` (Japanese), `id` (Indonesian), `bn` (Bengali),
`pa` (Punjabi), `fa` (Persian, RTL), `it` (Italian), `nl` (Dutch),
`ko` (Korean), `ms` (Malay).

## Calculator content (titles, descriptions, formulas, "How it works")

Calculator titles, descriptions, input labels, `formulaText` and `howItWorks`
come from the `@zen-calculator/calculators` package and are **English for all
locales**. They are not translated in any locale file, so they always render
in English via the i18next English fallback. Translating calculator content
is a separate content task (one JSON per calculator per locale) and is not
attempted here.

## RTL

`ur`, `ar` and `fa` are right-to-left. `components/I18nProvider.tsx` sets
`<html lang>` and `<html dir>` whenever the language changes.
