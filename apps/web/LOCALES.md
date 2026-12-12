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

Calculator content is locale-aware. English definitions in
`packages/calculators/src/definitions/` are the source of truth; per-locale
overlays in `packages/calculators/src/locales/<lng>/<slug>.json` are merged
onto them by `localizeDefinition()` (`packages/calculators/src/localize.ts`).
Any field missing from an overlay falls back to English. The web app renders
the active language's content on calculator pages, cards, search results and
category lists; the API serves it with `?lang=<lng>`.

| Locale | Calculator content |
| ------ | ------------------ |
| Urdu (`ur`) | **Complete** — all 90 calculators fully translated: titles, descriptions, keywords, input/output labels (incl. select options and band labels), unit labels, formula text, how-it-works, and the full ~600-800-word article. Numbers, units and formula symbols stay Latin. RTL. |
| Other 18 locales | English fallback for calculator content. UI chrome is translated (see above); translating their calculator content is a future batch — same overlay pattern as Urdu. |

## Flags

The language switcher shows **real flag images**, not emoji flags: local SVG
files in `apps/web/public/flags/` (e.g. `gb.svg`, `pk.svg`), rendered with
`<img>`. No runtime CDN dependency.

## RTL

`ur`, `ar` and `fa` are right-to-left. `components/I18nProvider.tsx` sets
`<html lang>` and `<html dir>` whenever the language changes.
