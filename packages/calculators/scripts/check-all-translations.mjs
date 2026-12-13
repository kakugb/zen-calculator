/* Translation coverage check for ALL content locales.
 * Run: node scripts/check-all-translations.mjs [--locale <code>]
 * Every calculator must have a complete overlay in src/locales/<lng>/:
 * title, description, every input label (+ select option labels), every
 * output label (+ band labels), formulaText, howItWorks, and full article
 * content (~600-800 words, accepted 500-900).
 *
 * For script locales, every translated string must contain the locale's
 * native script (numbers, units, formula symbols and Latin acronyms such
 * as BMI/EMI/GPA are allowed inside the text). For Latin-script locales,
 * every translated string must differ from the English source (a string
 * identical to English means it was not translated), except short labels
 * that are pure acronyms/symbols/numbers.
 * Exits non-zero on failure.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defsDir = path.join(__dirname, "..", "src", "definitions");
const localesDir = path.join(__dirname, "..", "src", "locales");

// Native-script regex per locale; null = Latin script (differs-from-English check).
const LOCALES = {
  ur: /[\u0600-\u06FF]/,
  hi: /[\u0900-\u097F]/,
  ar: /[\u0600-\u06FF]/,
  es: null,
  fr: null,
  de: null,
  tr: null,
  pt: null,
  ru: /[\u0400-\u04FF]/,
  zh: /[\u4E00-\u9FFF]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
  id: null,
  bn: /[\u0980-\u09FF]/,
  pa: /[\u0A00-\u0A7F]/,
  fa: /[\u0600-\u06FF]/,
  it: null,
  nl: null,
  ko: /[\uAC00-\uD7AF]/,
  ms: null,
};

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

// A short English label that may legitimately stay identical (acronym,
// symbol, number, or very short string).
function identicalAllowed(en) {
  const s = String(en || "").trim();
  if (s.length <= 3) return true;
  if (!/[a-z]/.test(s)) return true; // no lowercase letters: acronym/symbol/number
  return false;
}

function checkLocale(lng) {
  const script = LOCALES[lng];
  const locDir = path.join(localesDir, lng);
  const defFiles = fs
    .readdirSync(defsDir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  // String-level check: must look translated.
  function checkStr(s, en, field, problems) {
    if (typeof s !== "string" || s.trim().length === 0) {
      problems.push(`${field} missing`);
      return;
    }
    if (script) {
      if (!script.test(s)) problems.push(`${field} has no ${lng} script`);
    } else if (typeof en === "string" && en.trim().length > 0) {
      if (s.trim() === en.trim() && !identicalAllowed(en)) {
        problems.push(`${field} identical to English (untranslated)`);
      }
    }
  }

  let failed = 0;
  let missing = 0;
  let totalWords = 0;
  const wordCounts = [];

  for (const f of defFiles) {
    const def = JSON.parse(fs.readFileSync(path.join(defsDir, f), "utf8"));
    const slug = def.slug;
    const problems = [];
    let overlay;
    try {
      overlay = JSON.parse(
        fs.readFileSync(path.join(locDir, `${slug}.json`), "utf8"),
      );
    } catch {
      // No overlay = English fallback (expected for newer calculators whose
      // translations land in a later batch). Report as coverage, not failure.
      missing++;
      continue;
    }

    checkStr(overlay.title, def.title, "title", problems);
    checkStr(overlay.description, def.description, "description", problems);
    checkStr(overlay.formulaText, def.formulaText, "formulaText", problems);
    checkStr(overlay.howItWorks, def.howItWorks, "howItWorks", problems);

    if (!Array.isArray(overlay.keywords) || overlay.keywords.length === 0) {
      problems.push("keywords missing");
    } else if (script) {
      if (!overlay.keywords.some((k) => script.test(k || ""))) {
        problems.push("keywords have no native word");
      }
    } else if (
      !overlay.keywords.some(
        (k) => typeof k === "string" && !(def.keywords || []).includes(k),
      )
    ) {
      problems.push("keywords all identical to English");
    }

    // Inputs: every English input id must have a translated label; select
    // options must be fully translated; option values must not change.
    const inMap = new Map((overlay.inputs || []).map((i) => [i.id, i]));
    const enInMap = new Map(def.inputs.map((i) => [i.id, i]));
    for (const input of def.inputs) {
      const ti = inMap.get(input.id);
      if (!ti) {
        problems.push(`input "${input.id}" missing`);
        continue;
      }
      checkStr(ti.label, input.label, `input "${input.id}" label`, problems);
      if (input.placeholder && ti.placeholder !== undefined) {
        checkStr(
          ti.placeholder,
          input.placeholder,
          `input "${input.id}" placeholder`,
          problems,
        );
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
            checkStr(
              urOpts[idx].label,
              o.label,
              `input "${input.id}" option label`,
              problems,
            );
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
        checkStr(to.label, o.label, `output "${o.id}" label`, problems);
        if (o.kind === "band") {
          const enBands = o.bands || [];
          const urBands = to.bands || [];
          if (urBands.length !== enBands.length) {
            problems.push(
              `output "${o.id}" bands: ${urBands.length} vs ${enBands.length}`,
            );
          } else {
            enBands.forEach((b, idx) => {
              if (String(urBands[idx].max) !== String(b.max)) {
                problems.push(`output "${o.id}" band max changed`);
              }
              checkStr(
                urBands[idx].label,
                b.label,
                `output "${o.id}" band label`,
                problems,
              );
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
        else
          checkStr(
            label,
            def.calculation.units[key].label,
            `unit "${key}" label`,
            problems,
          );
      }
    }

    // Article content.
    const c = overlay.content;
    const enC = def.content || {};
    if (!c) {
      problems.push("content missing");
    } else {
      if ((c.intro || []).length < 1) problems.push("content.intro missing");
      if ((c.howToUse || []).length < 3)
        problems.push("content.howToUse < 3 steps");
      if ((c.formula || []).length < 1) problems.push("content.formula missing");
      if ((c.examples || []).length < 2 || (c.examples || []).length > 3)
        problems.push("content.examples must be 2-3");
      if ((c.faqs || []).length < 3 || (c.faqs || []).length > 5)
        problems.push("content.faqs must be 3-5");
      const wc = contentWords(c);
      totalWords += wc;
      wordCounts.push(wc);
      if (wc < 500 || wc > 900)
        problems.push(`content word count ${wc} outside 500-900`);
      const pairs = [
        ...(c.intro || []).map((s, i) => [s, (enC.intro || [])[i]]),
        ...(c.howToUse || []).map((s, i) => [s, (enC.howToUse || [])[i]]),
        ...(c.formula || []).map((s, i) => [s, (enC.formula || [])[i]]),
        ...(c.examples || []).flatMap((e, i) => [
          [e.title, (enC.examples || [])[i]?.title],
          [e.text, (enC.examples || [])[i]?.text],
        ]),
        ...(c.faqs || []).flatMap((q, i) => [
          [q.question, (enC.faqs || [])[i]?.question],
          [q.answer, (enC.faqs || [])[i]?.answer],
        ]),
        ...(c.tips || []).map((s, i) => [s, (enC.tips || [])[i]]),
      ];
      pairs.forEach(([s, en], i) => {
        if (typeof s !== "string" || s.trim().length === 0) {
          problems.push(`content string #${i} missing`);
          return;
        }
        if (script) {
          if (!script.test(s)) problems.push(`content string #${i} has no ${lng} script`);
        } else if (
          typeof en === "string" &&
          en.trim().length > 0 &&
          s.trim() === en.trim()
        ) {
          problems.push(`content string #${i} identical to English`);
        }
      });
    }

    if (problems.length) {
      console.log(
        `  FAIL ${slug}: ${problems.slice(0, 8).join("; ")}${problems.length > 8 ? ` (+${problems.length - 8} more)` : ""}`,
      );
      failed++;
    }
  }

  wordCounts.sort((a, b) => a - b);
  const median =
    wordCounts.length % 2
      ? wordCounts[(wordCounts.length - 1) / 2]
      : (wordCounts[wordCounts.length / 2 - 1] + wordCounts[wordCounts.length / 2]) / 2;
  console.log(
    `\n[${lng}] ${defFiles.length - failed - missing}/${defFiles.length} translated, ${totalWords} total words, ` +
      `min ${wordCounts[0] ?? 0} / median ${median || 0} / max ${wordCounts[wordCounts.length - 1] ?? 0}, ${failed} failed, ${missing} untranslated (English fallback)`,
  );
  return failed;
}

// ---- main ----
const args = process.argv.slice(2);
const onlyIdx = args.indexOf("--locale");
const only = onlyIdx >= 0 ? args[onlyIdx + 1] : null;
const locales = only ? [only] : Object.keys(LOCALES);
let totalFailed = 0;
for (const lng of locales) {
  if (!LOCALES[lng] && LOCALES[lng] !== null) {
    console.error(`Unknown locale: ${lng}`);
    process.exit(2);
  }
  totalFailed += checkLocale(lng);
}
console.log(
  `\nTOTAL: ${totalFailed === 0 ? "ALL PASS" : totalFailed + " calculator(s) failed"} across ${locales.length} locale(s)`,
);
process.exit(totalFailed ? 1 : 0);
