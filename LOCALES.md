# Zen Calculator — Locales

The web app ships **20 locales** with i18next (`apps/web/public/locales/<lng>/common.json`,
loaded client-side; language switcher in the header, choice persisted in
`localStorage` under `zen-lng`, default `en`, `fallbackLng: 'en'`).
Full detail lives in `apps/web/LOCALES.md`; this file is the summary.

## Fully translated (UI chrome + all 90 calculators' content)

| Locale | Code | Calculator words | Notes |
| --- | --- | --- | --- |
| English | `en` | 64,297 (source) | Source language. |
| Urdu | `ur` | 72,977 | Full translation incl. hero copy and footer. RTL. |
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

All 20 locales now have full calculator content (titles, descriptions, input/output
labels, formulas, how-it-works, full articles), verified 90/90 with
`packages/calculators/scripts/check-all-translations.mjs` and rendered live
(Hindi, Arabic RTL, Spanish spot-checked 2026-12-13). Commits `a2ccaf8b`,
`f3ef9bac`, `ce00842b`, `2a633c17`, `21c90c54`, `601cb699` (HEAD).

## UI-chrome-only (short standard UI words)

None — every locale now has full calculator content as well. The short UI
strings (nav, search placeholder, hero title/subtitle, buttons, category names,
footer text, section headings) live in `apps/web/public/locales/<lng>/common.json`.

## Calculator content

Calculator titles, descriptions, input labels, formulas and "How it works"
come from the `@zen-calculator/calculators` package and are localized via
per-locale overlays in `packages/calculators/src/locales/<lng>/<slug>.json`,
merged onto the English definitions by `localizeDefinition()`
(`packages/calculators/src/localize.ts`). English definitions in
`src/definitions/` remain the source of truth; numbers, units and formula
symbols stay Latin in every language.

**Known issue:** statically importing all 19 locales' overlays pushed First Load
JS on calculator pages to ~3.68 MB (measured 2026-12-13). Follow-up: lazy-load
locale overlays per language instead of static imports.

## RTL

`ur`, `ar` and `fa` are right-to-left; the app sets `<html lang dir>`
accordingly.
