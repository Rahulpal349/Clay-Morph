"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { getBirthdayFunFacts } from "@/lib/fun/date-fun";
import { formatInteger } from "@/lib/format";
import { getTodayLocalIso, getVisibleError } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { ResultCard } from "@/components/ui/ResultCard";

export default function BirthdayFunFacts() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [birthIso, setBirthIso] = useState("");
  const calc = useMemo(
    () => (birthIso ? getBirthdayFunFacts(birthIso) : null),
    [birthIso]
  );
  const res = calc && calc.ok ? calc : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Birth Date Explorer
        </h2>
        <ClayDatePicker
          label="Date of Birth"
          value={birthIso}
          max={todayIso}
          onChange={setBirthIso}
          leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(birthIso, calc && !calc.ok ? calc.error : undefined)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Birthday Highlights"
          hasError={!res}
          emptyMessage="Pick your birth date to uncover trivia, birthstone, zodiac, and next day milestone."
          copyText={
            res
              ? `Born on a ${res.weekday} (${res.season}) • ${res.zodiac} • ${res.birthstone}`
              : ""
          }
          onReset={() => setBirthIso("")}
          primaryDisplay={
            res ? <span>Born on a {res.weekday}</span> : "—"
          }
          subtitle={
            res
              ? `${formatInteger(res.daysToMilestone)} days until your ${formatInteger(res.nextMilestoneDays)}-day alive milestone!`
              : undefined
          }
        >
          {res && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { label: "Zodiac Sign", val: res.zodiac },
                { label: "Birthstone", val: res.birthstone },
                { label: "Chinese Zodiac", val: res.chineseSign },
                { label: "Season", val: res.season },
                { label: "Leap Year?", val: res.isLeapYearBorn ? "Yes (366 days)" : "Standard Year" },
                { label: "Days Lived", val: formatInteger(res.daysAlive) },
              ].map((fact) => (
                <div key={fact.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-black text-[#1E1B3A] dark:text-white">
                    {fact.val}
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
