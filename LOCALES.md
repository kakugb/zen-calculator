# Zen Calculator — Locales

The web app ships **20 locales** with i18next (`apps/web/public/locales/<lng>/common.json`,
loaded client-side; language switcher in the header, choice persisted in
`localStorage` under `zen-lng`, default `en`, `fallbackLng: 'en'`).
Full detail lives in `apps/web/LOCALES.md`; this file is the summary.

## Fully translated (UI chrome + all strings)

| Locale | Code | Notes |
| --- | --- | --- |
| English | `en` | Source language. |
| Urdu | `ur` | Full translation incl. hero copy and footer. RTL. |

## UI-chrome-only (short standard UI words)

The same short UI strings (nav, search placeholder, hero title/subtitle,
buttons, category names, footer text, section headings) are translated in:
`hi` (Hindi), `ar` (Arabic, RTL), `es` (Spanish), `fr` (French),
`de` (German), `tr` (Turkish), `pt` (Portuguese), `ru` (Russian),
`zh` (Chinese), `ja` (Japanese), `id` (Indonesian), `bn` (Bengali),
`pa` (Punjabi), `fa` (Persian, RTL), `it` (Italian), `nl` (Dutch),
`ko` (Korean), `ms` (Malay).

No long prose is invented in these languages.

## Calculator content — English fallback

Calculator titles, descriptions, input labels, formulas and "How it works"
come from the `@zen-calculator/calculators` package and are **English for all
locales**. They are not translated in any locale file. Translating calculator
content is a separate content task (one JSON per calculator per locale) and
is planned for later batches — English content first, other languages
progressively.

## RTL

`ur`, `ar` and `fa` are right-to-left; the app sets `<html lang dir>`
accordingly.
