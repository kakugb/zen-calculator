# Zen Calculator — Locales

The web app ships 20 locales under `public/locales/<lng>/common.json`,
loaded client-side with i18next (`lib/i18n.ts`). The language switcher in the
header switches language client-side and persists the choice in
`localStorage` under the key `zen-lng` (default `en`). `fallbackLng` is
`'en'`, so any missing key falls back to English.

## Fully translated (UI chrome + all 90 calculators' content)

All 20 locales now have full calculator content (2026-12-13, commits
`a2ccaf8b`, `f3ef9bac`, `ce00842b`, `2a633c17`, `21c90c54`, `601cb699`).

| Locale | Code | Calculator words | Notes |
| ------ | ---- | ---------------- | ----- |
| English | `en` | 64,297 (source) | Source language. |
| Urdu | `ur` | 72,977 | Full translation, including site name, tagline, hero copy, footer and all section labels. RTL. |
| Hindi | `hi` | 65,122 | |
| Arabic | `ar` | 52,129 | RTL. |
| Spanish | `es` | 69,563 | |
| French | `fr` | 65,758 | |
| German | `de` | 64,560 | |
| Turkish | `tr` | 51,330 | |
| Portuguese | `pt` | 68,083 | |
| Russian | `ru` | 57,176 | |
| Chinese | `zh` | 62,416 | |
| Japanese | `ja` | 69,970 | |
| Indonesian | `id` | 57,381 | |
| Bengali | `bn` | 51,318 | |
| Punjabi | `pa` | 61,694 | Gurmukhi script. |
| Persian | `fa` | 64,365 | RTL. |
| Italian | `it` | 66,209 | |
| Dutch | `nl` | 60,594 | |
| Korean | `ko` | 49,179 | |
| Malay | `ms` | 58,384 | |

## Calculator content (titles, descriptions, formulas, "How it works")

Calculator content is locale-aware. English definitions in
`packages/calculators/src/definitions/` are the source of truth; per-locale
overlays in `packages/calculators/src/locales/<lng>/<slug>.json` are merged
onto them by `localizeDefinition()` (`packages/calculators/src/localize.ts`).
Any field missing from an overlay falls back to English. The web app renders
the active language's content on calculator pages, cards, search results and
category lists; the API serves it with `?lang=<lng>`.

**Complete in all 20 locales** — all 90 calculators fully translated in every
locale: titles, descriptions, keywords, input/output labels (incl. select
options and band labels), unit labels, formula text, how-it-works, and the
full ~500-900-word article. Numbers, units and formula symbols stay Latin.
Verified 90/90 with `packages/calculators/scripts/check-all-translations.mjs`
and rendered live (Hindi, Arabic RTL, Spanish spot-checked 2026-12-13).

**Known issue:** statically importing all 19 locales' overlays pushed First Load
JS on calculator pages to ~3.68 MB (measured 2026-12-13). Follow-up: lazy-load
locale overlays per language instead of static imports.

## Flags

The language switcher shows **real flag images**, not emoji flags: local SVG
files in `apps/web/public/flags/` (e.g. `gb.svg`, `pk.svg`), rendered with
`<img>`. No runtime CDN dependency.

## RTL

`ur`, `ar` and `fa` are right-to-left. `components/I18nProvider.tsx` sets
`<html lang>` and `<html dir>` whenever the language changes.
