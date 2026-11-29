"use client";

import { useMemo, useState } from "react";
import { Palmtree } from "lucide-react";
import { parseStrictIsoUtc } from "@/lib/fun/date-fun";
import { formatInteger } from "@/lib/format";
import { getTodayLocalIso, getVisibleError } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RetirementCountdown() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [birthIso, setBirthIso] = useState("");
  const [retireAgeStr, setRetireAgeStr] = useState("60");

  const parsedAge = Number(retireAgeStr);
  const ageValid = Number.isFinite(parsedAge) && parsedAge >= 25 && parsedAge <= 95;

  const calc = useMemo(() => {
    if (!birthIso || !ageValid) return null;
    const birth = parseStrictIsoUtc(birthIso);
    if (!birth) return { ok: false as const, error: "Enter a valid birth date." };

    const targetDate = new Date(
      Date.UTC(
        birth.getUTCFullYear() + Math.round(parsedAge),
        birth.getUTCMonth(),
        birth.getUTCDate()
      )
    );
    const now = new Date();
    const todayUtc = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
    );
    const diffDays = Math.ceil((targetDate.getTime() - todayUtc.getTime()) / 86400000);
    const years = Math.max(0, diffDays / 365.2425);
    const workingWeekdays = Math.max(0, Math.round((diffDays / 7) * 5));
    const weekends = Math.max(0, Math.floor(diffDays / 7));

    return {
      ok: true as const,
      retiredAlready: diffDays <= 0,
      diffDays: Math.max(0, diffDays),
      years,
      workingWeekdays,
      weekends,
      targetIso: targetDate.toISOString().slice(0, 10),
    };
  }, [birthIso, parsedAge, ageValid]);

  const res = calc && calc.ok ? calc : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Retirement Target
        </h2>
        <ClayDatePicker
          label="Date of Birth"
          value={birthIso}
          max={todayIso}
          onChange={setBirthIso}
          leftIcon={<Palmtree className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(birthIso, calc && !calc.ok ? calc.error : undefined)}
        />
        <InputField
          label="Target Retirement Age"
          type="text"
          inputMode="numeric"
          value={retireAgeStr}
          onChange={(e) => setRetireAgeStr(e.target.value.replace(/\D/g, "").slice(0, 2))}
          placeholder="60"
          unitBadge="years"
          error={!ageValid && retireAgeStr ? "Enter an age between 25 and 95." : undefined}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Countdown to Retirement"
          hasError={!res}
          emptyMessage="Enter your birth date and target age to see your retirement countdown."
          copyText={
            res
              ? res.retiredAlready
                ? `Target retirement date (${res.targetIso}) reached!`
                : `${formatInteger(res.diffDays)} days until retirement (${res.targetIso})`
              : ""
          }
          onReset={() => {
            setBirthIso("");
            setRetireAgeStr("60");
          }}
          primaryDisplay={
            res ? (
              res.retiredAlready ? (
                <span>🏖️ Ready for Retirement!</span>
              ) : (
                <span className="tabular-nums">{formatInteger(res.diffDays)} Days</span>
              )
            ) : (
              "—"
            )
          }
          subtitle={
            res && !res.retiredAlready
              ? `Target Date: ${res.targetIso} (~${res.years.toFixed(1)} years remaining)`
              : res?.targetIso
                ? `Milestone date reached on ${res.targetIso}`
                : undefined
          }
        >
          {res && !res.retiredAlready && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                <p className="text-xs font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                  Est. Workdays Left
                </p>
                <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                  ~{formatInteger(res.workingWeekdays)}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                <p className="text-xs font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                  Weekends Ahead
                </p>
                <p className="mt-1 text-lg font-black text-[#5537DF] tabular-nums dark:text-[#C4B5FD]">
                  {formatInteger(res.weekends)}
                </p>
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
