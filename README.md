# Zen Calculator

A fast, beautiful, multi-language calculator hub — an original design with a
calm Zen aesthetic (sage green + warm neutrals, rounded cards, generous
whitespace). Thousands of free calculators across Finance, Health, Math,
Physics, Construction, Statistics and Everyday Life.

This repository is a monorepo. Batch 1 ships **40 calculators**; new
calculators are added as single JSON files (see below) and pushed daily.

## Tech stack

| Piece | Technology |
| --- | --- |
| Frontend | Next.js 15 (App Router, TypeScript) + TailwindCSS 3 |
| Backend | NestJS 11 (TypeScript) |
| Calculator data | JSON definitions in `packages/calculators` |
| Formula engine | Small safe expression evaluator (no `eval`) |
| i18n | i18next, 20 locales (see `LOCALES.md`) |
| Package manager | npm workspaces (Node >= 20) |

## Project structure

```
zen-calculator/
├── apps/
│   ├── web/                 # Next.js frontend (port 3000)
│   │   ├── app/             # App Router: home, /<slug>, /category/<name>
│   │   ├── components/      # Header, CalculatorForm, grids, footer
│   │   ├── lib/             # i18n setup, category helpers
│   │   └── public/locales/  # 20 locale files (common.json each)
│   └── api/                 # NestJS backend (port 3001)
│       └── src/calculators/ # Controller + service
├── packages/
│   └── calculators/         # Shared package
│       ├── src/
│       │   ├── engine.ts    # Safe formula engine
│       │   ├── types.ts     # JSON schema types
│       │   ├── index.ts     # Loads all definitions + helpers
│       │   └── definitions/ # One JSON file per calculator
│       └── scripts/smoke-test.js
├── LOCALES.md               # Translation coverage
└── README.md
```

## Setup

```bash
# Install all workspaces
npm install

# Build everything (calculators package, then API, then web)
npm run build
```

### Run the web app

```bash
npm run dev:web     # http://localhost:3000
# or production:
npm run build --workspace=@zen-calculator/web
npm start --workspace=@zen-calculator/web
```

### Run the API

```bash
npm run dev:api     # http://localhost:3001/api/health
# or production:
npm run build --workspace=@zen-calculator/api
npm start --workspace=@zen-calculator/api
```

Set `NEXT_PUBLIC_SITE_URL` for the web app (sitemap/SEO) and `PORT` for the
API when deploying. The API defaults to port 3001 with CORS enabled.

## API endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Status + calculator count |
| GET | `/api/calculators` | All definitions (`?category=` filters, `?lang=ur` for Urdu content) |
| GET | `/api/calculators/:slug` | One definition (404 if unknown; `?lang=ur` for Urdu content) |
| GET | `/api/categories` | Categories with counts |
| GET | `/api/search?q=...` | Search by title/description/keywords (`?lang=ur` searches Urdu content) |
| POST | `/api/calculate` | `{slug, inputs}` → `{slug, values}` |

## Translating calculator content

English definitions are the source of truth. Per-locale overlays live in
`packages/calculators/src/locales/<lng>/<slug>.json` and are merged onto the
English definition by `localizeDefinition()` (see
`packages/calculators/src/locales/SCHEMA.md` for the exact shape and rules).
Any field missing from an overlay falls back to English, so locales can be
translated incrementally. The web app renders the active language's content
everywhere — calculator pages, cards, search results and the API (`?lang=`).

- Urdu (`ur`): **complete** — all 90 calculators fully translated (titles,
  descriptions, input/output labels, formula text, how-it-works, full
  article). Numbers, units and formula symbols stay Latin.
- Other locales: English fallback for calculator content (UI chrome is
  translated — see `apps/web/LOCALES.md`).

```bash
# After adding or changing overlays:
node scripts/build-ur-registry.mjs   # regenerate src/locales/ur.ts
node scripts/check-translations.mjs  # verify all 90 Urdu overlays
```

Flags in the language switcher are real local SVG images in
`apps/web/public/flags/` (downloaded from flagcdn.com), rendered with
`<img>` — no emoji flags, no runtime CDN dependency.

## How to add a new calculator

Add **one JSON file** to `packages/calculators/src/definitions/<slug>.json`
and import it in `packages/calculators/src/index.ts` (add the import + one
line in the `calculators` array). No other code changes are needed — the
website and API pick it up automatically.

### Definition schema

```jsonc
{
  "id": "bmi",                          // short unique id
  "slug": "bmi-calculator",             // URL: /bmi-calculator
  "title": "BMI Calculator",
  "description": "Short SEO description (<=160 chars).",
  "category": "Health",                 // Finance|Health|Math|Physics|Construction|Statistics|Everyday Life
  "keywords": ["bmi", "body mass index"],
  "popular": true,                      // optional: show on homepage
  "inputs": [
    { "id": "weight", "label": "Weight", "type": "number", "unit": "kg",
      "default": 70, "min": 1, "max": 500 },
    { "id": "gender", "label": "Gender", "type": "select", "default": "male",
      "options": [{ "value": "male", "label": "Male" }] }
  ],
  "calculation": {
    "type": "formula",
    "expression": "weight / ((height / 100) * (height / 100))",
    "outputs": [
      { "id": "bmi", "label": "Your BMI", "decimals": 1 },
      { "id": "category", "label": "Category", "kind": "band", "source": "bmi",
        "bands": [{ "max": 18.5, "label": "Underweight" }, { "max": null, "label": "Obese" }] }
    ]
  },
  "formulaText": "BMI = weight (kg) / height (m)^2",
  "howItWorks": "Short plain-language explanation."
}
```

**Input types:** `number`, `select` (with `options`), `list` (comma-separated
numbers, e.g. `2, 4, 4, 5`), `date` (`YYYY-MM-DD`).

**Calculation types:**
- `formula` — a safe expression over input ids. Operators: `+ - * / % ^`,
  comparisons `== != < <= > >=`, logic `&& ||`, parentheses. Functions:
  `if(cond, a, b)`, `sqrt`, `pow`, `log` (base 10), `ln`, `exp`, `abs`, `min`,
  `max`, `round`, `floor`, `ceil`, `sum`, `count`, `mean`, `median`, `mode`,
  `stdev`, `stdev_sample`, `age_years`, `age_months`, `age_days`. Secondary
  outputs may have their own `expression` referencing inputs and earlier
  outputs. Never use `eval` — the engine is a small parser in `engine.ts`.
- `unit-conversion` — provide `units` as `{ key: { label, factor } }`
  (factor in the base unit); the UI renders value + from/to selects.
- `temperature` — converts between Celsius, Fahrenheit and Kelvin.

**After adding a definition**, run the checks:

```bash
npm run build --workspace=@zen-calculator/calculators
npm run test --workspace=@zen-calculator/calculators   # smoke tests incl. a full sweep of all definitions
node packages/calculators/scripts/content-check.js     # long-form content coverage + word counts
```

## Long-form content (one article per calculator)

Every calculator carries a `content` object in its JSON definition — a
~600-800 word article rendered on the calculator page below the calculator:

```jsonc
"content": {
  "intro": ["What the calculator does and why it matters (2-3 paragraphs)."],
  "howToUse": ["Step 1 — enter …", "Step 2 — …", "Step 3 — …"],
  "formula": ["The formula explained in plain words (1-2 paragraphs)."],
  "examples": [
    { "title": "Example 1 — …", "text": "Worked example with real numbers and the final result." }
  ],
  "faqs": [
    { "question": "…?", "answer": "…" }
  ],
  "tips": ["Common uses / practical advice (1 paragraph)."]
}
```

Rules: `examples` must be 2-3, `faqs` 3-5, total word count 500-900
(target 600-800). **Every number in a worked example must be verified
against the definition's formula** (compute it independently, e.g. with
Python) before the content is merged — never invent results. The schema
lives in `packages/calculators/src/types.ts` (`CalculatorContent`) and is
rendered by `apps/web/components/CalculatorContent.tsx`. Content is English;
section headings use i18n with English fallback.

## Batch 1 — the first 40 calculators

**Health:** BMI, BMR, Body Fat %, Ideal Weight, Calorie Needs, Water Intake.
**Finance:** Loan EMI, Compound Interest, Simple Interest, Mortgage Payment,
Salary to Hourly, Tip, Discount, Sales Tax, Savings Goal.
**Math:** Percentage, Percentage Increase/Decrease, Square Root, Exponent,
Log, Pythagorean Theorem, Slope, Area of Circle, Circumference, Length
Converter.
**Physics:** Speed, Distance, Time, Temperature Converter.
**Construction:** Square Footage, Concrete Volume, Paint Needed, Tile Needed.
**Statistics:** GPA, Grade %, Mean/Median/Mode, Standard Deviation,
Probability.
**Everyday Life:** Age, Fuel Cost.

## Batch 2 — 50 more calculators (total 90)

**Finance:** Future Value, Present Value, ROI, Inflation, Debt-to-Income Ratio,
Overtime Pay, Credit Card Payoff, Down Payment, Break-Even.
**Health:** Running Pace, Target Heart Rate, Protein Intake, Waist-to-Hip Ratio,
Lean Body Mass, Steps to Calories, Carbohydrate Intake, Body Surface Area,
Weight Loss Time.
**Math:** Rectangle Area, Triangle Area, Trapezoid Area, Sphere Volume,
Cylinder Volume, Cone Volume, Cube Volume, Quadratic Equation,
Distance Between Two Points.
**Physics:** Kinetic Energy, Potential Energy, Force, Work, Power, Momentum,
Ohm's Law.
**Construction:** Brick, Drywall, Flooring, Fence, Roofing, Gravel, Wallpaper.
**Statistics:** Variance, Weighted Average, Coefficient of Variation, Z-Score.
**Everyday Life:** Weight Converter, Volume Converter, Area Converter,
Speed Converter, Date Difference.

## License

MIT.
