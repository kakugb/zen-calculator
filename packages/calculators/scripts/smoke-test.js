/* Smoke tests for @zen-calculator/calculators.
 * Run: npm run test --workspace=@zen-calculator/calculators (after build).
 * Exits non-zero if any check fails. */
const {
  calculators,
  evaluateCalculator,
  getCalculatorBySlug,
} = require("../dist/index.js");

let passed = 0;
let failed = 0;

function check(name, actual, expected, tolerance = 0.01) {
  const ok =
    typeof expected === "string"
      ? actual === expected
      : Math.abs(actual - expected) <= tolerance;
  if (ok) {
    passed++;
    console.log(`  PASS ${name}: ${actual}`);
  } else {
    failed++;
    console.log(`  FAIL ${name}: got ${actual}, expected ${expected}`);
  }
}

function evalSlug(slug, inputs) {
  const def = getCalculatorBySlug(slug);
  if (!def) throw new Error(`missing definition: ${slug}`);
  const res = evaluateCalculator(def, inputs);
  if (res.error) throw new Error(`${slug}: ${res.error}`);
  return res.values;
}

console.log("== Zen Calculator smoke tests ==");

// 1. BMI: 70 kg / 175 cm -> ~22.9, Healthy weight
const bmi = evalSlug("bmi-calculator", { weight: 70, height: 175 });
check("BMI value", bmi.bmi, 22.9, 0.05);
check("BMI category", bmi.category, "Healthy weight");

// 2. Loan EMI: 100000 @10% for 12 months -> ~8791.59
const emi = evalSlug("loan-emi-calculator", {
  principal: 100000,
  rate: 10,
  months: 12,
});
check("Loan EMI", emi.emi, 8791.59, 0.5);
check("Loan total interest", emi.totalInterest, 5499.08, 1);

// 3. Percentage: 20% of 150 = 30
const pct = evalSlug("percentage-calculator", { percent: 20, number: 150 });
check("20% of 150", pct.result, 30);

// 4. Compound interest: 10000 @5% for 10y annual -> 16288.95
const ci = evalSlug("compound-interest-calculator", {
  principal: 10000,
  rate: 5,
  years: 10,
  timesPerYear: 1,
});
check("Compound final amount", ci.finalAmount, 16288.95, 0.5);

// 5. Mortgage: 300000 @6.5% 30y -> ~1896.20/month
const mtg = evalSlug("mortgage-calculator", {
  principal: 300000,
  rate: 6.5,
  years: 30,
});
check("Mortgage payment", mtg.monthlyPayment, 1896.2, 1);

// 6. BMR male 70kg/175cm/30y -> 1648.75
const bmr = evalSlug("bmr-calculator", {
  gender: "male",
  weight: 70,
  height: 175,
  age: 30,
});
check("BMR male", bmr.bmr, 1648.75, 1);

// 7. Mean/median/mode of 2,4,4,4,5,5,7,9
const mmm = evalSlug("mean-median-mode-calculator", {
  values: "2, 4, 4, 4, 5, 5, 7, 9",
});
check("Mean", mmm.mean, 5);
check("Median", mmm.median, 4.5);
check("Mode", mmm.mode, 4);

// 8. Temperature: 25C -> 77F
const temp = evalSlug("temperature-converter", {
  value: 25,
  fromUnit: "C",
  toUnit: "F",
});
check("25C in F", temp.result, 77);

// 9. Length: 1 mile -> 5280 ft
const len = evalSlug("length-converter", {
  value: 1,
  fromUnit: "mi",
  toUnit: "ft",
});
check("1 mile in feet", len.result, 5280, 0.5);

// 10. Pythagorean 3,4 -> 5
const py = evalSlug("pythagorean-theorem-calculator", { a: 3, b: 4 });
check("Hypotenuse 3-4", py.c, 5);

// 11. Tip: $50 @15% -> tip 7.5, total 57.5
const tip = evalSlug("tip-calculator", { bill: 50, tipPercent: 15, people: 1 });
check("Tip amount", tip.tipAmount, 7.5);
check("Total with tip", tip.total, 57.5);

// 12. Body fat (Navy, male, waist 85, neck 38, height 175) -> ~16.9%
const bf = evalSlug("body-fat-percentage-calculator", {
  gender: "male",
  waist: 85,
  neck: 38,
  hip: 95,
  height: 175,
});
check("Body fat male", bf.bodyFat, 16.9, 0.5);

// 13. Standard deviation of 2,4,4,4,5,5,7,9 -> population 2.0
const sd = evalSlug("standard-deviation-calculator", {
  values: "2, 4, 4, 4, 5, 5, 7, 9",
});
check("Population stdev", sd.population, 2.0, 0.05);
check("Sample stdev", sd.sample, 2.14, 0.05);

// 14. Age: born 2000-01-01 -> years >= 25, days consistent
const age = evalSlug("age-calculator", { birthDate: "2000-01-01" });
check("Age years sane", age.years >= 25 && age.years <= 30 ? 1 : 0, 1);
check("Age days > years*365", age.days > age.years * 365 ? 1 : 0, 1);

// 15. Every definition evaluates with defaults and no error.
console.log("== Full sweep: all definitions with defaults ==");
let sweepFailed = 0;
for (const def of calculators) {
  const res = evaluateCalculator(def, {});
  if (res.error) {
    sweepFailed++;
    console.log(`  FAIL ${def.slug}: ${res.error}`);
  }
}
if (sweepFailed === 0) {
  passed++;
  console.log(`  PASS all ${calculators.length} definitions evaluate with defaults`);
} else {
  failed++;
}
check("Definition count", calculators.length, 40);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
