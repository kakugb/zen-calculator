/* Regenerate src/locales/ur.ts from src/locales/ur/*.json overlay files.
 * Run: node scripts/build-ur-registry.mjs
 * The registry maps each calculator slug to its Urdu overlay and is imported
 * by localize.ts. Keys are the file basenames minus ".json".
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const dir = path.join(__dirname, "..", "src", "locales", "ur");
const out = path.join(__dirname, "..", "src", "locales", "ur.ts");

const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .sort();

const lines = [];
lines.push("/**");
lines.push(" * Urdu translation overlays, one per calculator (keyed by slug).");
lines.push(" *");
lines.push(" * Generated file — do not edit by hand. Regenerate after adding or changing");
lines.push(" * overlay files in `src/locales/ur/`:");
lines.push(" *   node scripts/build-ur-registry.mjs");
lines.push(" */");
lines.push('import type { CalculatorTranslation } from "../types";');
lines.push("");
for (const f of files) {
  const slug = f.replace(/\.json$/, "");
  const varName = "t_" + slug.replace(/[^a-zA-Z0-9]/g, "_");
  lines.push(`import ${varName} from "./ur/${f}";`);
}
lines.push("");
lines.push("export const urTranslations: Record<string, CalculatorTranslation> = {");
for (const f of files) {
  const slug = f.replace(/\.json$/, "");
  const varName = "t_" + slug.replace(/[^a-zA-Z0-9]/g, "_");
  lines.push(`  "${slug}": ${varName} as CalculatorTranslation,`);
}
lines.push("};");
lines.push("");

fs.writeFileSync(out, lines.join("\n"));
console.log(`Wrote ${out} with ${files.length} overlays.`);
