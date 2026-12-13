// Merge each locale's per-calculator overlay JSONs into a single static
// file the browser can fetch on demand:
//   packages/calculators/src/locales/<lng>/<slug>.json
//     -> apps/web/public/locale-content/<lng>.json
// (one file per locale, keyed by slug, same shape as the generated
// `<lng>Translations` registry object).
// Run automatically as `prebuild` / `predev` in apps/web/package.json.
// The output is a build artifact: do not commit it (see .gitignore).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const webRoot = join(here, "..");
const localesDir = join(
  webRoot,
  "..",
  "..",
  "packages",
  "calculators",
  "src",
  "locales",
);
const outDir = join(webRoot, "public", "locale-content");

mkdirSync(outDir, { recursive: true });

const locales = readdirSync(localesDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

let totalFiles = 0;
for (const lng of locales) {
  const dir = join(localesDir, lng);
  const merged = {};
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort();
  for (const file of files) {
    const slug = file.replace(/\.json$/, "");
    merged[slug] = JSON.parse(readFileSync(join(dir, file), "utf8"));
  }
  writeFileSync(join(outDir, `${lng}.json`), JSON.stringify(merged));
  totalFiles += files.length;
  console.log(`locale-content: ${lng}.json (${files.length} calculators)`);
}
console.log(
  `locale-content: wrote ${locales.length} locale files (${totalFiles} overlays) -> ${outDir}`,
);
