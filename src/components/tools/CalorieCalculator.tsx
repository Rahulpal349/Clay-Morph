"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import {
  ACTIVITY_LEVELS,
  BiologicalSex,
  calculateCalories,
} from "@/lib/calculators/health";
import { formatInteger } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function CalorieCalculator() {
  const [sex, setSex] = useState<BiologicalSex>("male");
  const [age, setAge] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [activity, setActivity] = useState("1.55");

  const cAge = validateNumberInput(age, { label: "Age", min: 10, max: 110, integerOnly: true });
  const cH = validateNumberInput(heightCm, { label: "Height (cm)", min: 80, max: 260 });
  const cW = validateNumberInput(weightKg, { label: "Weight (kg)", min: 20, max: 400 });

  const isEmpty =
    age.trim() === "" || heightCm.trim() === "" || weightKg.trim() === "";

  const calculation = useMemo(() => {
    if (!cAge.valid || cAge.value === undefined) return { ok: false as const, error: cAge.error ?? "" };
    if (!cH.valid || cH.value === undefined) return { ok: false as const, error: cH.error ?? "" };
    if (!cW.valid || cW.value === undefined) return { ok: false as const, error: cW.error ?? "" };
    return calculateCalories({
      sex,
      age: cAge.value,
      heightCm: cH.value,
      weightKg: cW.value,
      activityMultiplier: Number(activity),
    });
  }, [sex, cAge, cH, cW, activity]);

  const res = calculation.ok ? calculation.result : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Profile
          </h2>
          <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
            {(["male", "female"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSex(s)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold capitalize ${
                  sex === s
                    ? "bg-[#7C5CFC] text-white"
                    : "text-[#6D688A] dark:text-[#A8A2CA]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <InputField
          label="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="e.g. 28"
          inputMode="numeric"
          unitBadge="years"
          error={getVisibleError(age, !cAge.valid ? cAge.error : undefined)}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InputField
            label="Height"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            placeholder="e.g. 175"
            inputMode="decimal"
            unitBadge="cm"
            error={getVisibleError(heightCm, !cH.valid ? cH.error : undefined)}
          />
          <InputField
            label="Weight"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            placeholder="e.g. 70"
            inputMode="decimal"
            unitBadge="kg"
            error={getVisibleError(weightKg, !cW.valid ? cW.error : undefined)}
          />
        </div>

        <UnitSelect
          label="Activity Level"
          value={activity}
          options={ACTIVITY_LEVELS.map((a) => ({
            value: String(a.multiplier),
            label: a.label,
          }))}
          onChange={(e) => setActivity(e.target.value)}
        />
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Daily Calorie Needs (TDEE)"
          hasError={!res}
          emptyMessage={
            isEmpty
              ? "Enter your age, height, and weight to estimate daily calories."
              : !calculation.ok
                ? calculation.error
                : ""
          }
          copyText={
            res
              ? `Maintenance: ${res.maintenanceCalories} kcal/day | BMR: ${res.bmr} kcal | Weight Loss: ${res.weightLoss} kcal | Lean Gain: ${res.mildWeightGain} kcal`
              : ""
          }
          onReset={() => {
            setSex("male");
            setAge("");
            setHeightCm("");
            setWeightKg("");
            setActivity("1.55");
          }}
          badge={
            res && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE8F0] px-3 py-1 text-xs font-extrabold text-[#DB2777] dark:bg-[#462134] dark:text-[#F9A8D4]">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                BMR: {formatInteger(res.bmr)} kcal
              </span>
            )
          }
          primaryDisplay={
            res ? (
              <div className="flex items-baseline gap-2">
                <AnimatedNumber
                  value={res.maintenanceCalories}
                  formatter={(v) => formatInteger(Math.round(v))}
                />
                <span className="text-lg font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  kcal / day
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            res && (
              <span>
                Balanced daily macros: <strong>{Math.round(res.proteinGrams)}g</strong> protein •{" "}
                <strong>{Math.round(res.carbsGrams)}g</strong> carbs •{" "}
                <strong>{Math.round(res.fatGrams)}g</strong> fat
              </span>
            )
          }
        >
          {res && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {[
                { label: "Mild Loss (-0.25kg/wk)", value: res.mildWeightLoss, tint: "bg-[#E5F3FF] dark:bg-[#1D354D]" },
                { label: "Weight Loss (-0.5kg/wk)", value: res.weightLoss, tint: "bg-[#E8FAEF] dark:bg-[#193528]" },
                { label: "Mild Gain (+0.25kg/wk)", value: res.mildWeightGain, tint: "bg-[#FFF3DC] dark:bg-[#443118]" },
              ].map((goal) => (
                <div key={goal.label} className={`rounded-2xl p-3.5 ${goal.tint}`}>
                  <p className="text-[11px] font-extrabold text-[#5D5780] dark:text-[#D5D0F0]">
                    {goal.label}
                  </p>
                  <p className="mt-1 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {formatInteger(goal.value)} kcal
                  </p>
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
