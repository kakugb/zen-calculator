/* Urdu translation coverage check for @zen-calculator/calculators.
 * Run: node scripts/check-translations.mjs
 * Every calculator must have a complete Urdu overlay in src/locales/ur/:
 * title, description, every input label (+ select option labels), every
 * output label (+ band labels), formulaText, howItWorks, and full article
 * content (~600-800 words, accepted 500-900). Every translated string must
 * contain Urdu script (numbers, units, formula symbols and Latin acronyms
 * such as BMI/EMI/GPA are allowed inside the Urdu text). Exits non-zero
 * on failure.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const defsDir = path.join(__dirname, "..", "src", "definitions");
const urDir = path.join(__dirname, "..", "src", "locales", "ur");

const URDU = /[\u0600-\u06FF]/;

function words(s) {
  return String(s || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function contentWords(c) {
  let n = 0;
  for (const p of c.intro || []) n += words(p);
  for (const p of c.howToUse || []) n += words(p);
  for (const p of c.formula || []) n += words(p);
  for (const e of c.examples || []) n += words(e.title) + words(e.text);
  for (const f of c.faqs || []) n += words(f.question) + words(f.answer);
  for (const p of c.tips || []) n += words(p);
  return n;
}

function hasUrdu(s, field, problems) {
  if (typeof s !== "string" || s.trim().length === 0) {
    problems.push(`${field} missing`);
  } else if (!URDU.test(s)) {
    problems.push(`${field} has no Urdu script`);
  }
}

let failed = 0;
let totalWords = 0;
const defFiles = fs.readdirSync(defsDir).filter((f) => f.endsWith(".json"));

for (const f of defFiles.sort()) {
  const def = JSON.parse(fs.readFileSync(path.join(defsDir, f), "utf8"));
  const slug = def.slug;
  const problems = [];
  let overlay;
  try {
    overlay = JSON.parse(
      fs.readFileSync(path.join(urDir, `${slug}.json`), "utf8"),
    );
  } catch {
    console.log(`  FAIL ${slug}: no Urdu overlay file`);
    failed++;
    continue;
  }

  hasUrdu(overlay.title, "title", problems);
  hasUrdu(overlay.description, "description", problems);
  hasUrdu(overlay.formulaText, "formulaText", problems);
  hasUrdu(overlay.howItWorks, "howItWorks", problems);

  if (!Array.isArray(overlay.keywords) || overlay.keywords.length === 0) {
    problems.push("keywords missing");
  } else if (!overlay.keywords.some((k) => URDU.test(k))) {
    problems.push("keywords have no Urdu word");
  }

  // Inputs: every English input id must have a translated label; select
  // options must be fully translated.
  const inMap = new Map((overlay.inputs || []).map((i) => [i.id, i]));
  for (const input of def.inputs) {
    const ti = inMap.get(input.id);
    if (!ti) {
      problems.push(`input "${input.id}" missing`);
      continue;
    }
    hasUrdu(ti.label, `input "${input.id}" label`, problems);
    if (input.placeholder && ti.placeholder !== undefined) {
      hasUrdu(ti.placeholder, `input "${input.id}" placeholder`, problems);
    }
    if (input.type === "select") {
      const enOpts = input.options || [];
      const urOpts = ti.options || [];
      if (urOpts.length !== enOpts.length) {
        problems.push(
          `input "${input.id}" options: ${urOpts.length} vs ${enOpts.length} English`,
        );
      } else {
        enOpts.forEach((o, idx) => {
          if (String(urOpts[idx].value) !== String(o.value)) {
            problems.push(`input "${input.id}" option value changed`);
          }
          hasUrdu(urOpts[idx].label, `input "${input.id}" option label`, problems);
        });
      }
    }
  }

  // Outputs (formula calculators): every output label + band labels.
  if (def.calculation.type === "formula") {
    const outMap = new Map((overlay.outputs || []).map((o) => [o.id, o]));
    for (const o of def.calculation.outputs) {
      const to = outMap.get(o.id);
      if (!to) {
        problems.push(`output "${o.id}" missing`);
        continue;
      }
      hasUrdu(to.label, `output "${o.id}" label`, problems);
      if (o.kind === "band") {
        const enBands = o.bands || [];
        const urBands = to.bands || [];
        if (urBands.length !== enBands.length) {
          problems.push(`output "${o.id}" bands: ${urBands.length} vs ${enBands.length}`);
        } else {
          enBands.forEach((b, idx) => {
            if (String(urBands[idx].max) !== String(b.max)) {
              problems.push(`output "${o.id}" band max changed`);
            }
            hasUrdu(urBands[idx].label, `output "${o.id}" band label`, problems);
          });
        }
      }
    }
  }

  // Unit-conversion calculators: every unit key must have a translated label.
  if (def.calculation.type === "unit-conversion") {
    for (const key of Object.keys(def.calculation.units)) {
      const label = overlay.units && overlay.units[key];
      if (label === undefined) problems.push(`unit "${key}" missing`);
      else hasUrdu(label, `unit "${key}" label`, problems);
    }
  }

  // Article content.
  const c = overlay.content;
  if (!c) {
    problems.push("content missing");
  } else {
    if ((c.intro || []).length < 1) problems.push("content.intro missing");
    if ((c.howToUse || []).length < 3) problems.push("content.howToUse < 3 steps");
    if ((c.formula || []).length < 1) problems.push("content.formula missing");
    if ((c.examples || []).length < 2 || (c.examples || []).length > 3)
      problems.push("content.examples must be 2-3");
    if ((c.faqs || []).length < 3 || (c.faqs || []).length > 5)
      problems.push("content.faqs must be 3-5");
    const wc = contentWords(c);
    totalWords += wc;
    if (wc < 500 || wc > 900) problems.push(`content word count ${wc} outside 500-900`);
    const checkStrings = [
      ...(c.intro || []),
      ...(c.howToUse || []),
      ...(c.formula || []),
      ...(c.examples || []).flatMap((e) => [e.title, e.text]),
      ...(c.faqs || []).flatMap((q) => [q.question, q.answer]),
      ...(c.tips || []),
    ];
    checkStrings.forEach((s, i) => {
      if (typeof s !== "string" || !URDU.test(s || "")) {
        problems.push(`content string #${i} has no Urdu script`);
      }
    });
  }

  if (problems.length) {
    console.log(`  FAIL ${slug}: ${problems.slice(0, 8).join("; ")}${problems.length > 8 ? ` (+${problems.length - 8} more)` : ""}`);
    failed++;
  }
}

console.log(
  `\nTranslation check (ur): ${defFiles.length - failed}/${defFiles.length} pass, ${totalWords} total Urdu words, ${failed} failed`,
);
process.exit(failed ? 1 : 0);
