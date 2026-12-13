import type { CalculatorDefinition, Category } from "./types";
import { localizeCalculators } from "./localize";
export * from "./types";
export * from "./engine";
export * from "./localize";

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
import futureValue from "./definitions/future-value-calculator.json";
import presentValue from "./definitions/present-value-calculator.json";
import roi from "./definitions/roi-calculator.json";
import inflation from "./definitions/inflation-calculator.json";
import debtToIncome from "./definitions/debt-to-income-calculator.json";
import overtimePay from "./definitions/overtime-pay-calculator.json";
import creditCardPayoff from "./definitions/credit-card-payoff-calculator.json";
import downPayment from "./definitions/down-payment-calculator.json";
import breakEven from "./definitions/break-even-calculator.json";
import pace from "./definitions/pace-calculator.json";
import targetHeartRate from "./definitions/target-heart-rate-calculator.json";
import proteinIntake from "./definitions/protein-intake-calculator.json";
import waistToHip from "./definitions/waist-to-hip-ratio-calculator.json";
import leanBodyMass from "./definitions/lean-body-mass-calculator.json";
import stepsToCalories from "./definitions/steps-to-calories-calculator.json";
import carbIntake from "./definitions/carbohydrate-intake-calculator.json";
import bodySurfaceArea from "./definitions/body-surface-area-calculator.json";
import weightLossTime from "./definitions/weight-loss-time-calculator.json";
import rectangleArea from "./definitions/rectangle-area-calculator.json";
import triangleArea from "./definitions/triangle-area-calculator.json";
import trapezoidArea from "./definitions/trapezoid-area-calculator.json";
import sphereVolume from "./definitions/sphere-volume-calculator.json";
import cylinderVolume from "./definitions/cylinder-volume-calculator.json";
import coneVolume from "./definitions/cone-volume-calculator.json";
import cubeVolume from "./definitions/cube-volume-calculator.json";
import quadratic from "./definitions/quadratic-equation-calculator.json";
import distancePoints from "./definitions/distance-between-points-calculator.json";
import kineticEnergy from "./definitions/kinetic-energy-calculator.json";
import potentialEnergy from "./definitions/potential-energy-calculator.json";
import forceCalc from "./definitions/force-calculator.json";
import workCalc from "./definitions/work-calculator.json";
import powerCalc from "./definitions/power-calculator.json";
import momentum from "./definitions/momentum-calculator.json";
import ohmsLaw from "./definitions/ohms-law-calculator.json";
import brick from "./definitions/brick-calculator.json";
import drywall from "./definitions/drywall-calculator.json";
import flooring from "./definitions/flooring-calculator.json";
import fence from "./definitions/fence-calculator.json";
import roofing from "./definitions/roofing-calculator.json";
import gravel from "./definitions/gravel-calculator.json";
import wallpaper from "./definitions/wallpaper-calculator.json";
import variance from "./definitions/variance-calculator.json";
import weightedAverage from "./definitions/weighted-average-calculator.json";
import coefVariation from "./definitions/coefficient-of-variation-calculator.json";
import zScore from "./definitions/z-score-calculator.json";
import weightConverter from "./definitions/weight-converter.json";
import volumeConverter from "./definitions/volume-converter.json";
import areaConverter from "./definitions/area-converter.json";
import speedConverter from "./definitions/speed-converter.json";
import dateDifference from "./definitions/date-difference-calculator.json";
import sip from "./definitions/sip-calculator.json";
import loanBalance from "./definitions/loan-balance-calculator.json";
import salaryRaise from "./definitions/salary-raise-calculator.json";
import incomeTax from "./definitions/income-tax-calculator.json";
import hourlyToSalary from "./definitions/hourly-to-salary-calculator.json";
import grossToNet from "./definitions/gross-to-net-pay-calculator.json";
import carLoan from "./definitions/car-loan-calculator.json";
import homeAffordability from "./definitions/home-affordability-calculator.json";
import effectiveAnnualRate from "./definitions/effective-annual-rate-calculator.json";
import sleepDebt from "./definitions/sleep-debt-calculator.json";
import caloriesBurned from "./definitions/calories-burned-calculator.json";
import vo2Max from "./definitions/vo2-max-calculator.json";
import bloodPressure from "./definitions/blood-pressure-calculator.json";
import oneRepMax from "./definitions/one-rep-max-calculator.json";
import macroCalc from "./definitions/macro-calculator.json";
import cholesterolRatio from "./definitions/cholesterol-ratio-calculator.json";
import waistToHeight from "./definitions/waist-to-height-ratio-calculator.json";
import ellipseArea from "./definitions/ellipse-area-calculator.json";
import pyramidVolume from "./definitions/pyramid-volume-calculator.json";
import torusVolume from "./definitions/torus-volume-calculator.json";
import parallelogramArea from "./definitions/parallelogram-area-calculator.json";
import rhombusArea from "./definitions/rhombus-area-calculator.json";
import circleSectorArea from "./definitions/circle-sector-area-calculator.json";
import rectangularPrismVolume from "./definitions/rectangular-prism-volume-calculator.json";
import heronTriangle from "./definitions/heron-triangle-area-calculator.json";
import densityCalc from "./definitions/density-calculator.json";
import pressureCalc from "./definitions/pressure-calculator.json";
import wavelengthCalc from "./definitions/wavelength-calculator.json";
import frequencyCalc from "./definitions/frequency-calculator.json";
import accelerationCalc from "./definitions/acceleration-calculator.json";
import torqueCalc from "./definitions/torque-calculator.json";
import gravitationalForce from "./definitions/gravitational-force-calculator.json";
import heatEnergy from "./definitions/heat-energy-calculator.json";
import stairCalc from "./definitions/stair-calculator.json";
import concreteBags from "./definitions/concrete-bags-calculator.json";
import decking from "./definitions/decking-calculator.json";
import tileGrout from "./definitions/tile-grout-calculator.json";
import sodCalc from "./definitions/sod-calculator.json";
import mulchCalc from "./definitions/mulch-calculator.json";
import lumberBoardFeet from "./definitions/lumber-board-feet-calculator.json";
import standardError from "./definitions/standard-error-calculator.json";
import sumCalc from "./definitions/sum-calculator.json";
import relativeFrequency from "./definitions/relative-frequency-calculator.json";
import marginOfError from "./definitions/margin-of-error-calculator.json";
import timeConverter from "./definitions/time-converter.json";
import dataConverter from "./definitions/data-converter.json";
import fuelEfficiency from "./definitions/fuel-efficiency-calculator.json";
import cookingConverter from "./definitions/cooking-converter.json";
import shoeSize from "./definitions/shoe-size-converter.json";
import splitBill from "./definitions/split-bill-calculator.json";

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
  futureValue as CalculatorDefinition,
  presentValue as CalculatorDefinition,
  roi as CalculatorDefinition,
  inflation as CalculatorDefinition,
  debtToIncome as CalculatorDefinition,
  overtimePay as CalculatorDefinition,
  creditCardPayoff as CalculatorDefinition,
  downPayment as CalculatorDefinition,
  breakEven as CalculatorDefinition,
  pace as CalculatorDefinition,
  targetHeartRate as CalculatorDefinition,
  proteinIntake as CalculatorDefinition,
  waistToHip as CalculatorDefinition,
  leanBodyMass as CalculatorDefinition,
  stepsToCalories as CalculatorDefinition,
  carbIntake as CalculatorDefinition,
  bodySurfaceArea as CalculatorDefinition,
  weightLossTime as CalculatorDefinition,
  rectangleArea as CalculatorDefinition,
  triangleArea as CalculatorDefinition,
  trapezoidArea as CalculatorDefinition,
  sphereVolume as CalculatorDefinition,
  cylinderVolume as CalculatorDefinition,
  coneVolume as CalculatorDefinition,
  cubeVolume as CalculatorDefinition,
  quadratic as CalculatorDefinition,
  distancePoints as CalculatorDefinition,
  kineticEnergy as CalculatorDefinition,
  potentialEnergy as CalculatorDefinition,
  forceCalc as CalculatorDefinition,
  workCalc as CalculatorDefinition,
  powerCalc as CalculatorDefinition,
  momentum as CalculatorDefinition,
  ohmsLaw as CalculatorDefinition,
  brick as CalculatorDefinition,
  drywall as CalculatorDefinition,
  flooring as CalculatorDefinition,
  fence as CalculatorDefinition,
  roofing as CalculatorDefinition,
  gravel as CalculatorDefinition,
  wallpaper as CalculatorDefinition,
  variance as CalculatorDefinition,
  weightedAverage as CalculatorDefinition,
  coefVariation as CalculatorDefinition,
  zScore as CalculatorDefinition,
  weightConverter as CalculatorDefinition,
  volumeConverter as CalculatorDefinition,
  areaConverter as CalculatorDefinition,
  speedConverter as CalculatorDefinition,
  dateDifference as CalculatorDefinition,
  sip as CalculatorDefinition,
  loanBalance as CalculatorDefinition,
  salaryRaise as CalculatorDefinition,
  incomeTax as CalculatorDefinition,
  hourlyToSalary as CalculatorDefinition,
  grossToNet as CalculatorDefinition,
  carLoan as CalculatorDefinition,
  homeAffordability as CalculatorDefinition,
  effectiveAnnualRate as CalculatorDefinition,
  sleepDebt as CalculatorDefinition,
  caloriesBurned as CalculatorDefinition,
  vo2Max as CalculatorDefinition,
  bloodPressure as CalculatorDefinition,
  oneRepMax as CalculatorDefinition,
  macroCalc as CalculatorDefinition,
  cholesterolRatio as CalculatorDefinition,
  waistToHeight as CalculatorDefinition,
  ellipseArea as CalculatorDefinition,
  pyramidVolume as CalculatorDefinition,
  torusVolume as CalculatorDefinition,
  parallelogramArea as CalculatorDefinition,
  rhombusArea as CalculatorDefinition,
  circleSectorArea as CalculatorDefinition,
  rectangularPrismVolume as CalculatorDefinition,
  heronTriangle as CalculatorDefinition,
  densityCalc as CalculatorDefinition,
  pressureCalc as CalculatorDefinition,
  wavelengthCalc as CalculatorDefinition,
  frequencyCalc as CalculatorDefinition,
  accelerationCalc as CalculatorDefinition,
  torqueCalc as CalculatorDefinition,
  gravitationalForce as CalculatorDefinition,
  heatEnergy as CalculatorDefinition,
  stairCalc as CalculatorDefinition,
  concreteBags as CalculatorDefinition,
  decking as CalculatorDefinition,
  tileGrout as CalculatorDefinition,
  sodCalc as CalculatorDefinition,
  mulchCalc as CalculatorDefinition,
  lumberBoardFeet as CalculatorDefinition,
  standardError as CalculatorDefinition,
  sumCalc as CalculatorDefinition,
  relativeFrequency as CalculatorDefinition,
  marginOfError as CalculatorDefinition,
  timeConverter as CalculatorDefinition,
  dataConverter as CalculatorDefinition,
  fuelEfficiency as CalculatorDefinition,
  cookingConverter as CalculatorDefinition,
  shoeSize as CalculatorDefinition,
  splitBill as CalculatorDefinition,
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

export function searchCalculators(
  query: string,
  locale = "en",
): CalculatorDefinition[] {
  const q = query.trim().toLowerCase();
  const defs = localizeCalculators(calculators, locale);
  if (!q) return defs;
  return defs.filter((c) =>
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
