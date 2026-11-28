import { cleanFloat } from "@/lib/format";
import { validateNumberInput } from "@/lib/validation";

export type BmiUnitMode = "metric" | "imperial";

export type BmiCategoryId = "underweight" | "normal" | "overweight" | "obese";

export interface BmiResult {
  bmi: number;
  bmiPrime: number;
  category: {
    id: BmiCategoryId;
    label: string;
    description: string;
    badgeBg: string;
    badgeText: string;
  };
  healthyWeightRangeKg: { min: number; max: number };
  healthyWeightRangeLbs: { min: number; max: number };
  heightMeters: number;
  weightKg: number;
  /** Clamped 0-100 visual position across BMI 12..40 */
  gaugePercent: number;
}

const KG_PER_LB = 0.45359237;
const METERS_PER_INCH = 0.0254;

export function classifyBmi(bmi: number): BmiResult["category"] {
  if (bmi < 18.5) {
    return {
      id: "underweight",
      label: "Underweight",
      description: "Below the standard 18.5–24.9 healthy weight range.",
      badgeBg: "bg-[#E5F3FF] dark:bg-[#1D354D]",
      badgeText: "text-[#0369A1] dark:text-[#7DD3FC]",
    };
  }
  if (bmi < 25) {
    return {
      id: "normal",
      label: "Normal weight",
      description: "Within the standard 18.5–24.9 healthy weight range.",
      badgeBg: "bg-[#E4F8EC] dark:bg-[#1C3D2D]",
      badgeText: "text-[#15803D] dark:text-[#86EFAC]",
    };
  }
  if (bmi < 30) {
    return {
      id: "overweight",
      label: "Overweight",
      description: "Between 25.0 and 29.9 on the adult WHO BMI scale.",
      badgeBg: "bg-[#FFF3DC] dark:bg-[#443118]",
      badgeText: "text-[#B45309] dark:text-[#FCD34D]",
    };
  }
  return {
    id: "obese",
    label: "Obese",
    description: "30.0 or higher on the adult WHO BMI scale.",
    badgeBg: "bg-[#FFE8F0] dark:bg-[#462134]",
    badgeText: "text-[#BE185D] dark:text-[#F9A8D4]",
  };
}

export function calculateBmiMetric(
  rawHeightCm: string,
  rawWeightKg: string
): { ok: true; result: BmiResult } | { ok: false; error: string; field?: "height" | "weight" } {
  const heightCheck = validateNumberInput(rawHeightCm, {
    label: "Height (cm)",
    required: true,
    allowNegative: false,
    allowZero: false,
    min: 30,
    max: 300,
  });

  if (!heightCheck.valid || heightCheck.value === undefined) {
    return {
      ok: false,
      error: heightCheck.error ?? "Please enter a valid height in cm.",
      field: "height",
    };
  }

  const weightCheck = validateNumberInput(rawWeightKg, {
    label: "Weight (kg)",
    required: true,
    allowNegative: false,
    allowZero: false,
    min: 2,
    max: 600,
  });

  if (!weightCheck.valid || weightCheck.value === undefined) {
    return {
      ok: false,
      error: weightCheck.error ?? "Please enter a valid weight in kg.",
      field: "weight",
    };
  }

  return buildBmiOutput(heightCheck.value / 100, weightCheck.value);
}

export function calculateBmiImperial(
  rawFeet: string,
  rawInches: string,
  rawWeightLbs: string
): { ok: true; result: BmiResult } | { ok: false; error: string; field?: "feet" | "inches" | "weight" } {
  const feetCheck = validateNumberInput(rawFeet, {
    label: "Feet",
    required: true,
    allowNegative: false,
    allowZero: true,
    min: 0,
    max: 9,
  });

  if (!feetCheck.valid || feetCheck.value === undefined) {
    return {
      ok: false,
      error: feetCheck.error ?? "Enter feet between 0 and 9.",
      field: "feet",
    };
  }

  const inchesCheck = validateNumberInput(rawInches || "0", {
    label: "Inches",
    required: false,
    allowNegative: false,
    allowZero: true,
    min: 0,
    max: 119,
  });

  if (!inchesCheck.valid) {
    return {
      ok: false,
      error: inchesCheck.error ?? "Enter valid inches.",
      field: "inches",
    };
  }

  const totalInches = feetCheck.value * 12 + (inchesCheck.value ?? 0);
  if (totalInches < 12 || totalInches > 120) {
    return {
      ok: false,
      error: "Total height must be between 1 ft (12 in) and 10 ft (120 in).",
      field: "feet",
    };
  }

  const weightCheck = validateNumberInput(rawWeightLbs, {
    label: "Weight (lbs)",
    required: true,
    allowNegative: false,
    allowZero: false,
    min: 5,
    max: 1300,
  });

  if (!weightCheck.valid || weightCheck.value === undefined) {
    return {
      ok: false,
      error: weightCheck.error ?? "Please enter a valid weight in lbs.",
      field: "weight",
    };
  }

  const heightMeters = totalInches * METERS_PER_INCH;
  const weightKg = weightCheck.value * KG_PER_LB;
  return buildBmiOutput(heightMeters, weightKg);
}

function buildBmiOutput(heightMeters: number, weightKg: number): { ok: true; result: BmiResult } {
  const rawBmi = weightKg / (heightMeters * heightMeters);
  const bmi = cleanFloat(Math.round(rawBmi * 10) / 10, 4);
  const bmiPrime = cleanFloat(Math.round((rawBmi / 25) * 100) / 100, 4);

  const minKg = cleanFloat(Math.round(18.5 * heightMeters * heightMeters * 10) / 10, 4);
  const maxKg = cleanFloat(Math.round(24.9 * heightMeters * heightMeters * 10) / 10, 4);

  const minLbs = cleanFloat(Math.round((minKg / KG_PER_LB) * 10) / 10, 5);
  const maxLbs = cleanFloat(Math.round((maxKg / KG_PER_LB) * 10) / 10, 5);

  // Map BMI [12, 40] onto [0, 100] for visual slider bar
  const gaugePercent = Math.min(100, Math.max(0, ((rawBmi - 12) / (40 - 12)) * 100));

  return {
    ok: true,
    result: {
      bmi,
      bmiPrime,
      category: classifyBmi(bmi),
      healthyWeightRangeKg: { min: minKg, max: maxKg },
      healthyWeightRangeLbs: { min: minLbs, max: maxLbs },
      heightMeters,
      weightKg,
      gaugePercent,
    },
  };
}
