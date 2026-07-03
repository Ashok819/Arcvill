import type { CalculatorInputs, CalculatorResult, ConstructionQuality } from "@/types";

/**
 * Approximate construction cost & material estimator.
 * Rates are indicative per sq.ft (INR) and per-unit material consumption
 * figures commonly used for early-stage budgeting in Indian construction.
 * These are ESTIMATES for planning purposes only — not a formal quotation.
 */

const RATE_PER_SQFT: Record<ConstructionQuality, number> = {
  standard: 1850,
  premium: 2450,
  luxury: 3400,
};

// Approximate material consumption per sq.ft of built-up area
const MATERIAL_PER_SQFT = {
  cementBags: 0.4, // bags
  steelKg: 4.2, // kg
  bricksCount: 8.5, // units
  sandCft: 1.1, // cubic ft
  aggregateCft: 0.95, // cubic ft
};

const QUALITY_TIMELINE_MULTIPLIER: Record<ConstructionQuality, number> = {
  standard: 1,
  premium: 1.15,
  luxury: 1.35,
};

export function calculateConstructionEstimate(
  inputs: CalculatorInputs
): CalculatorResult {
  const { builtUpArea, floors, quality } = inputs;

  const totalArea = builtUpArea * Math.max(floors, 1);
  const rate = RATE_PER_SQFT[quality];

  const estimatedCost = Math.round(totalArea * rate);

  const cement = Math.round(totalArea * MATERIAL_PER_SQFT.cementBags);
  const steel = Math.round(totalArea * MATERIAL_PER_SQFT.steelKg);
  const bricks = Math.round(totalArea * MATERIAL_PER_SQFT.bricksCount);
  const sand = Math.round(totalArea * MATERIAL_PER_SQFT.sandCft);
  const aggregate = Math.round(totalArea * MATERIAL_PER_SQFT.aggregateCft);

  // Labour cost estimated at ~18% of total project cost
  const labour = Math.round(estimatedCost * 0.18);

  // Base timeline: ~1 month per 1000 sq.ft per floor, quality-adjusted, min 4 months
  const baseMonths = (totalArea / 1000) * QUALITY_TIMELINE_MULTIPLIER[quality];
  const timelineMonths = Math.max(4, Math.round(baseMonths + floors * 0.5));

  return {
    estimatedCost,
    cement,
    steel,
    bricks,
    sand,
    aggregate,
    labour,
    timelineMonths,
  };
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}
