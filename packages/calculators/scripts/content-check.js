/* Content coverage check for @zen-calculator/calculators.
 * Run: node scripts/content-check.js (after build).
 * Every calculator must have long-form `content` of ~600-800 words
 * (accepted range 500-900), with intro, how-to-use steps, formula
 * explanation, 2-3 worked examples and 3-5 FAQs. Exits non-zero on failure.
 */
const { calculators } = require("../dist/index.js");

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

let failed = 0;
for (const def of calculators) {
  const c = def.content;
  if (!c) {
    console.log(`  FAIL ${def.slug}: no content`);
    failed++;
    continue;
  }
  const problems = [];
  if ((c.intro || []).length < 1) problems.push("intro missing");
  if ((c.howToUse || []).length < 3) problems.push("howToUse < 3 steps");
  if ((c.formula || []).length < 1) problems.push("formula missing");
  if ((c.examples || []).length < 2 || (c.examples || []).length > 3)
    problems.push("examples must be 2-3");
  if ((c.faqs || []).length < 3 || (c.faqs || []).length > 5)
    problems.push("faqs must be 3-5");
  const wc = contentWords(c);
  if (wc < 500 || wc > 900)
    problems.push(`word count ${wc} outside 500-900`);
  if (problems.length) {
    console.log(`  FAIL ${def.slug}: ${problems.join("; ")}`);
    failed++;
  }
}

const total = calculators.reduce(
  (sum, d) => sum + (d.content ? contentWords(d.content) : 0),
  0,
);
console.log(
  `\nContent check: ${calculators.length - failed}/${calculators.length} pass, ${total} total words, ${failed} failed`,
);
process.exit(failed ? 1 : 0);
