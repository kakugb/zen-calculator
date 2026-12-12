# Calculator content translations — overlay format

English definitions in `src/definitions/<slug>.json` are the source of truth.
A locale overlay is one file per calculator: `src/locales/<lng>/<slug>.json`.
It is merged onto the English definition by `localizeDefinition()` in
`src/localize.ts`. Any field missing from an overlay falls back to English.

## Overlay JSON shape

```jsonc
{
  "title": "بی ایم آئی کیلکولیٹر",            // translated title
  "description": "…",                          // translated description
  "keywords": ["بی ایم آئی", "BMI", "وزن"],    // Urdu search words + Latin acronym
  "inputs": [
    { "id": "weight", "label": "وزن", "placeholder": "…" },
    { "id": "gender", "label": "جنس",
      "options": [{ "value": "male", "label": "مرد" }] }
  ],
  "outputs": [
    { "id": "bmi", "label": "آپ کا بی ایم آئی" },
    { "id": "category", "label": "زمرہ",
      "bands": [{ "max": 18.5, "label": "کم وزن" }] }
  ],
  "units": { "kg": "کلوگرام" },                // only for unit-conversion calculators
  "formulaText": "BMI = وزن (kg) / قد (m)^2",  // symbols stay Latin
  "howItWorks": "…",
  "content": {                                  // full article, same shape as English
    "intro": ["…", "…"],
    "howToUse": ["مرحلہ 1: …", "…", "…", "…"],
    "formula": ["…"],
    "examples": [{ "title": "…", "text": "…" }],
    "faqs": [{ "question": "…", "answer": "…" }],
    "tips": ["…"]
  }
}
```

## Rules

- Translate into natural, correct Urdu (never transliteration). All prose
  must contain Urdu script.
- Keep numbers, units (kg, cm, %, $, °C), formula symbols and Latin acronyms
  (BMI, EMI, GPA) exactly as in English; translate the words around them.
- `options[].value` and `bands[].max` must match the English definition
  exactly — only `label` changes.
- Worked examples: translate the text, keep every number identical, and
  re-verify the arithmetic with the formula before saving.
- Article content: same structure as the English `content` (intro 1-2 paras,
  howToUse 3-4 steps, formula 1-2 paras, examples 2-3, faqs 3-5, tips),
  total ~600-800 words (accepted 500-900).
- Do not translate `id`, `slug`, `category`, or `type` fields — overlays do
  not contain them.

## Workflow

1. Read `src/definitions/<slug>.json` (English source).
2. Write `src/locales/<lng>/<slug>.json`.
3. Validate JSON parses (`node -e "JSON.parse(...)"` or python).
4. Run `node scripts/check-translations.mjs` — it must pass for your slugs.
5. After all overlays exist, run `node scripts/build-ur-registry.mjs` to
   regenerate `src/locales/ur.ts`.

## Adding a new locale later

Same pattern: `src/locales/<lng>/` + a `<lng>.ts` registry + an entry in
`localize.ts` `TRANSLATIONS` + `CONTENT_LOCALES`. Until a locale has overlays,
its calculator content renders in English (documented in `apps/web/LOCALES.md`).
