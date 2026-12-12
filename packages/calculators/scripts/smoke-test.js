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


// 16. Batch 2 — Finance
const fv = evalSlug("future-value-calculator", { initial: 5000, monthly: 200, rate: 6, years: 10 });
check("Future value", fv.futureValue, 41872.85, 0.5);
check("FV contributions", fv.totalContributions, 29000);
check("FV interest", fv.interestEarned, 12872.85, 0.5);
const pv = evalSlug("present-value-calculator", { future: 20000, rate: 5, years: 10 });
check("Present value", pv.presentValue, 12278.27, 0.5);
const roi = evalSlug("roi-calculator", { cost: 1000, gain: 1500 });
check("ROI", roi.roi, 50);
check("ROI profit", roi.profit, 500);
const inf = evalSlug("inflation-calculator", { price: 100, rate: 3, years: 10 });
check("Inflation future price", inf.futurePrice, 134.39, 0.05);
const dti = evalSlug("debt-to-income-calculator", { debt: 1500, income: 5000 });
check("DTI", dti.dti, 30);
check("DTI rating", dti.rating, "Good");
const ot = evalSlug("overtime-pay-calculator", { rate: 20, regularHours: 40, overtimeHours: 10 });
check("Overtime total pay", ot.totalPay, 1100);
check("Overtime pay", ot.overtimePay, 300);
const cc = evalSlug("credit-card-payoff-calculator", { balance: 5000, apr: 18, payment: 200 });
check("CC payoff months", cc.months, 31.57, 0.05);
check("CC total interest", cc.totalInterest, 1314, 1);
const dp = evalSlug("down-payment-calculator", { price: 400000, percent: 20 });
check("Down payment", dp.downPayment, 80000);
check("Down payment loan", dp.loanAmount, 320000);
const be = evalSlug("break-even-calculator", { fixed: 10000, price: 50, variable: 30 });
check("Break-even units", be.units, 500);
check("Break-even revenue", be.revenue, 25000);

// 17. Batch 2 — Health
const pace = evalSlug("pace-calculator", { distance: 5, time: 30 });
check("Running pace", pace.pace, 6);
check("Running speed", pace.speed, 10);
const thr = evalSlug("target-heart-rate-calculator", { age: 30 });
check("Max heart rate", thr.maxHeartRate, 190);
check("Target zone high", thr.zoneHigh, 161.5, 0.05);
const prot = evalSlug("protein-intake-calculator", { weight: 70, activity: 1.4 });
check("Protein intake", prot.protein, 98);
const whr = evalSlug("waist-to-hip-ratio-calculator", { waist: 85, hip: 95 });
check("Waist-to-hip ratio", whr.whr, 0.89, 0.01);
check("WHR risk", whr.risk, "Moderate risk");
const lbm = evalSlug("lean-body-mass-calculator", { gender: "male", weight: 80, height: 180 });
check("Lean body mass male", lbm.lbm, 61.4, 0.1);
const steps = evalSlug("steps-to-calories-calculator", { steps: 10000, weight: 70 });
check("Steps calories", steps.calories, 400);
check("Steps distance", steps.distance, 7.62, 0.05);
const carbs = evalSlug("carbohydrate-intake-calculator", { calories: 2000, percent: 50 });
check("Carbs grams", carbs.carbs, 250);
const bsa = evalSlug("body-surface-area-calculator", { height: 175, weight: 70 });
check("Body surface area", bsa.bsa, 1.84, 0.02);
const wl = evalSlug("weight-loss-time-calculator", { current: 90, target: 80, weeklyLoss: 0.5 });
check("Weight loss weeks", wl.weeks, 20);

// 18. Batch 2 — Math
const rect = evalSlug("rectangle-area-calculator", { length: 5, width: 4 });
check("Rectangle area", rect.area, 20);
check("Rectangle perimeter", rect.perimeter, 18);
const tri = evalSlug("triangle-area-calculator", { base: 10, height: 6 });
check("Triangle area", tri.area, 30);
const trap = evalSlug("trapezoid-area-calculator", { base1: 6, base2: 10, height: 4 });
check("Trapezoid area", trap.area, 32);
const sph = evalSlug("sphere-volume-calculator", { radius: 3 });
check("Sphere volume", sph.volume, 113.1, 0.05);
check("Sphere surface", sph.surfaceArea, 113.1, 0.05);
const cyl = evalSlug("cylinder-volume-calculator", { radius: 2, height: 5 });
check("Cylinder volume", cyl.volume, 62.83, 0.05);
const cone = evalSlug("cone-volume-calculator", { radius: 3, height: 4 });
check("Cone volume", cone.volume, 37.7, 0.05);
const cube = evalSlug("cube-volume-calculator", { side: 4 });
check("Cube volume", cube.volume, 64);
const quad = evalSlug("quadratic-equation-calculator", { a: 1, b: -3, c: 2 });
check("Quadratic discriminant", quad.discriminant, 1);
check("Quadratic root1", quad.root1, 2);
check("Quadratic root2", quad.root2, 1);
const dist2 = evalSlug("distance-between-points-calculator", { x1: 0, y1: 0, x2: 3, y2: 4 });
check("Distance between points", dist2.distance, 5);

// 19. Batch 2 — Physics
const ke = evalSlug("kinetic-energy-calculator", { mass: 2, velocity: 3 });
check("Kinetic energy", ke.energy, 9);
const pe = evalSlug("potential-energy-calculator", { mass: 5, height: 10 });
check("Potential energy", pe.energy, 490.5, 0.05);
const force = evalSlug("force-calculator", { mass: 5, acceleration: 2 });
check("Force", force.force, 10);
const work = evalSlug("work-calculator", { force: 10, distance: 5 });
check("Work", work.work, 50);
const power = evalSlug("power-calculator", { work: 100, time: 5 });
check("Power", power.power, 20);
const mom = evalSlug("momentum-calculator", { mass: 4, velocity: 3 });
check("Momentum", mom.momentum, 12);
const ohm = evalSlug("ohms-law-calculator", { current: 2, resistance: 5 });
check("Ohm voltage", ohm.voltage, 10);
check("Ohm power", ohm.power, 20);

// 20. Batch 2 — Construction
const brick = evalSlug("brick-calculator", { wallLength: 5, wallHeight: 3, brickLength: 20, brickHeight: 10, waste: 10 });
check("Bricks needed", brick.bricks, 825);
const dry = evalSlug("drywall-calculator", { length: 5, height: 4 });
check("Drywall sheets", dry.sheets, 7);
const flr = evalSlug("flooring-calculator", { area: 200, waste: 10, boxCoverage: 20 });
check("Flooring boxes", flr.boxes, 11);
const fence = evalSlug("fence-calculator", { length: 30, panelLength: 1.8 });
check("Fence panels", fence.panels, 17);
check("Fence posts", fence.posts, 18);
const roof = evalSlug("roofing-calculator", { length: 10, width: 8, pitch: 1.0, bundleCoverage: 3.1 });
check("Roofing bundles", roof.bundles, 26);
const grav = evalSlug("gravel-calculator", { length: 5, width: 4, depth: 0.1 });
check("Gravel volume", grav.volume, 2);
check("Gravel weight", grav.weight, 3.2, 0.05);
const wp = evalSlug("wallpaper-calculator", { wallLength: 5, wallHeight: 4, rollCoverage: 5 });
check("Wallpaper rolls", wp.rolls, 4);

// 21. Batch 2 — Statistics
const variance = evalSlug("variance-calculator", { values: "2, 4, 4, 4, 5, 5, 7, 9" });
check("Population variance", variance.population, 4);
check("Sample variance", variance.sample, 4.57, 0.05);
const wavg = evalSlug("weighted-average-calculator", { score1: 90, weight1: 30, score2: 80, weight2: 30, score3: 70, weight3: 40 });
check("Weighted average", wavg.weightedAverage, 79);
const cv = evalSlug("coefficient-of-variation-calculator", { values: "2, 4, 4, 4, 5, 5, 7, 9" });
check("Coefficient of variation", cv.cv, 40);
const z = evalSlug("z-score-calculator", { value: 7, values: "2, 4, 4, 4, 5, 5, 7, 9" });
check("Z-score", z.zScore, 1);

// 22. Batch 2 — Everyday Life (converters + date difference)
const wt = evalSlug("weight-converter", { value: 1, fromUnit: "kg", toUnit: "lb" });
check("1 kg in lb", wt.result, 2.2046, 0.001);
const vol = evalSlug("volume-converter", { value: 1, fromUnit: "gal", toUnit: "L" });
check("1 gal in L", vol.result, 3.7854, 0.001);
const area = evalSlug("area-converter", { value: 1, fromUnit: "acre", toUnit: "m2" });
check("1 acre in m2", area.result, 4046.86, 0.01);
const spd = evalSlug("speed-converter", { value: 100, fromUnit: "kmh", toUnit: "mph" });
check("100 kmh in mph", spd.result, 62.1372, 0.01);
const dd = evalSlug("date-difference-calculator", { startDate: "2026-01-01", endDate: "2026-01-11" });
check("Date difference days", dd.days, 10);
check("Date difference weeks", dd.weeks, 1.43, 0.01);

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
check("Definition count", calculators.length, 90);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
