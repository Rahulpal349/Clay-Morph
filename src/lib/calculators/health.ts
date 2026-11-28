import { cleanFloat } from "@/lib/format";

export type BiologicalSex = "male" | "female";

export interface CalorieInput {
  sex: BiologicalSex;
  age: number;
  heightCm: number;
  weightKg: number;
  activityMultiplier: number;
}

export interface CalorieResult {
  bmr: number;
  maintenanceCalories: number;
  mildWeightLoss: number;
  weightLoss: number;
  mildWeightGain: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

export const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "Sedentary (little or no exercise)", multiplier: 1.2 },
  { id: "light", label: "Lightly active (1–3 days/week)", multiplier: 1.375 },
  { id: "moderate", label: "Moderately active (3–5 days/week)", multiplier: 1.55 },
  { id: "active", label: "Very active (6–7 days/week)", multiplier: 1.725 },
  { id: "athlete", label: "Extra active (physical job / 2x training)", multiplier: 1.9 },
] as const;

/**
 * Calculates daily calorie targets using the Mifflin-St Jeor equation.
 */
export function calculateCalories(
  input: CalorieInput
): { ok: true; result: CalorieResult } | { ok: false; error: string } {
  const { sex, age, heightCm, weightKg, activityMultiplier } = input;
  if (!Number.isFinite(age) || age < 10 || age > 110) {
    return { ok: false, error: "Age must be between 10 and 110 years." };
  }
  if (!Number.isFinite(heightCm) || heightCm < 80 || heightCm > 260) {
    return { ok: false, error: "Height must be between 80 cm and 260 cm." };
  }
  if (!Number.isFinite(weightKg) || weightKg < 20 || weightKg > 400) {
    return { ok: false, error: "Weight must be between 20 kg and 400 kg." };
  }

  const baseBmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = Math.round(sex === "male" ? baseBmr + 5 : baseBmr - 161);
  const maintenanceCalories = Math.round(bmr * activityMultiplier);

  // Balanced 30% protein / 40% carbs / 30% fat macro split at maintenance
  const proteinGrams = cleanFloat((maintenanceCalories * 0.3) / 4, 4);
  const carbsGrams = cleanFloat((maintenanceCalories * 0.4) / 4, 4);
  const fatGrams = cleanFloat((maintenanceCalories * 0.3) / 9, 4);

  return {
    ok: true,
    result: {
      bmr,
      maintenanceCalories,
      mildWeightLoss: Math.max(1200, maintenanceCalories - 250),
      weightLoss: Math.max(1200, maintenanceCalories - 500),
      mildWeightGain: maintenanceCalories + 250,
      proteinGrams,
      carbsGrams,
      fatGrams,
    },
  };
}
