import type { CalculatorDefinition, Category } from "./types";
export * from "./types";
export * from "./engine";

import bmi from "./definitions/bmi-calculator.json";
import bmr from "./definitions/bmr-calculator.json";
import bodyFat from "./definitions/body-fat-percentage-calculator.json";
import idealWeight from "./definitions/ideal-weight-calculator.json";
import calorieNeeds from "./definitions/calorie-needs-calculator.json";
import waterIntake from "./definitions/water-intake-calculator.json";
import loanEmi from "./definitions/loan-emi-calculator.json";
import compoundInterest from "./definitions/compound-interest-calculator.json";
import simpleInterest from "./definitions/simple-interest-calculator.json";
import mortgage from "./definitions/mortgage-calculator.json";
import salaryHourly from "./definitions/salary-to-hourly-calculator.json";
import tip from "./definitions/tip-calculator.json";
import discount from "./definitions/discount-calculator.json";
import salesTax from "./definitions/sales-tax-calculator.json";
import savingsGoal from "./definitions/savings-goal-calculator.json";
import percentage from "./definitions/percentage-calculator.json";
import percentageChange from "./definitions/percentage-change-calculator.json";
import squareRoot from "./definitions/square-root-calculator.json";
import exponent from "./definitions/exponent-calculator.json";
import logCalc from "./definitions/log-calculator.json";
import pythagorean from "./definitions/pythagorean-theorem-calculator.json";
import slope from "./definitions/slope-calculator.json";
import areaCircle from "./definitions/area-of-circle-calculator.json";
import circumference from "./definitions/circumference-calculator.json";
import lengthConverter from "./definitions/length-converter.json";
import speed from "./definitions/speed-calculator.json";
import distance from "./definitions/distance-calculator.json";
import timeCalc from "./definitions/time-calculator.json";
import temperature from "./definitions/temperature-converter.json";
import squareFootage from "./definitions/square-footage-calculator.json";
import concrete from "./definitions/concrete-volume-calculator.json";
import paint from "./definitions/paint-calculator.json";
import tile from "./definitions/tile-calculator.json";
import gpa from "./definitions/gpa-calculator.json";
import gradePercentage from "./definitions/grade-percentage-calculator.json";
import meanMedianMode from "./definitions/mean-median-mode-calculator.json";
import standardDeviation from "./definitions/standard-deviation-calculator.json";
import probability from "./definitions/probability-calculator.json";
import age from "./definitions/age-calculator.json";
import fuelCost from "./definitions/fuel-cost-calculator.json";

export const calculators: CalculatorDefinition[] = [
  bmi as CalculatorDefinition,
  bmr as CalculatorDefinition,
  bodyFat as CalculatorDefinition,
  idealWeight as CalculatorDefinition,
  calorieNeeds as CalculatorDefinition,
  waterIntake as CalculatorDefinition,
  loanEmi as CalculatorDefinition,
  compoundInterest as CalculatorDefinition,
  simpleInterest as CalculatorDefinition,
  mortgage as CalculatorDefinition,
  salaryHourly as CalculatorDefinition,
  tip as CalculatorDefinition,
  discount as CalculatorDefinition,
  salesTax as CalculatorDefinition,
  savingsGoal as CalculatorDefinition,
  percentage as CalculatorDefinition,
  percentageChange as CalculatorDefinition,
  squareRoot as CalculatorDefinition,
  exponent as CalculatorDefinition,
  logCalc as CalculatorDefinition,
  pythagorean as CalculatorDefinition,
  slope as CalculatorDefinition,
  areaCircle as CalculatorDefinition,
  circumference as CalculatorDefinition,
  lengthConverter as CalculatorDefinition,
  speed as CalculatorDefinition,
  distance as CalculatorDefinition,
  timeCalc as CalculatorDefinition,
  temperature as CalculatorDefinition,
  squareFootage as CalculatorDefinition,
  concrete as CalculatorDefinition,
  paint as CalculatorDefinition,
  tile as CalculatorDefinition,
  gpa as CalculatorDefinition,
  gradePercentage as CalculatorDefinition,
  meanMedianMode as CalculatorDefinition,
  standardDeviation as CalculatorDefinition,
  probability as CalculatorDefinition,
  age as CalculatorDefinition,
  fuelCost as CalculatorDefinition,
];

export const categories: Category[] = [
  "Finance",
  "Health",
  "Math",
  "Physics",
  "Construction",
  "Statistics",
  "Everyday Life",
];

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function getCalculatorsByCategory(category: Category): CalculatorDefinition[] {
  return calculators.filter((c) => c.category === category);
}

export function searchCalculators(query: string): CalculatorDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return calculators;
  return calculators.filter((c) =>
    [c.title, c.description, c.category, ...c.keywords]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

export function getPopularCalculators(): CalculatorDefinition[] {
  return calculators.filter((c) => c.popular);
}

export function getRelatedCalculators(
  def: CalculatorDefinition,
  limit = 4,
): CalculatorDefinition[] {
  const sameCategory = calculators.filter(
    (c) => c.category === def.category && c.slug !== def.slug,
  );
  const others = calculators.filter(
    (c) => c.category !== def.category && c.slug !== def.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
