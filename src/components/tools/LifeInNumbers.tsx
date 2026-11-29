"use client";

import { useMemo, useState } from "react";
import { HeartPulse } from "lucide-react";
import { calculateLifeInNumbers } from "@/lib/fun/date-fun";
import { formatInteger } from "@/lib/format";
import { getTodayLocalIso, getVisibleError } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { ResultCard } from "@/components/ui/ResultCard";

export default function LifeInNumbers() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [birthIso, setBirthIso] = useState("");
  const calc = useMemo(
    () => (birthIso ? calculateLifeInNumbers(birthIso) : null),
    [birthIso]
  );
  const res = calc && calc.ok ? calc : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Birth Date
        </h2>
        <ClayDatePicker
          label="Your Birth Date"
          value={birthIso}
          max={todayIso}
          onChange={setBirthIso}
          leftIcon={<HeartPulse className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(birthIso, calc && !calc.ok ? calc.error : undefined)}
        />
        <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          Estimates your heartbeats (~72 bpm), breaths (~16/min), full lunar cycles, and hours lived.
        </p>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Your Life Milestones"
          hasError={!res}
          emptyMessage="Choose your birth date to visualize your life in days, heartbeats, and breaths."
          copyText={
            res
              ? `${formatInteger(res.days)} days • ~${formatInteger(res.heartbeats)} heartbeats • ~${formatInteger(res.breaths)} breaths`
              : ""
          }
          onReset={() => setBirthIso("")}
          primaryDisplay={
            res ? (
              <span className="tabular-nums">
                <AnimatedNumber value={res.days} formatter={(v) => `${formatInteger(Math.round(v))} Days`} />
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            res ? `${formatInteger(res.hours)} hours (${formatInteger(res.minutes)} minutes)` : undefined
          }
        >
          {res && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Estimated Heartbeats ❤️", val: formatInteger(res.heartbeats), tint: "bg-[#FFE8F0] dark:bg-[#462134]" },
                { label: "Estimated Breaths 🌬️", val: formatInteger(res.breaths), tint: "bg-[#E5F3FF] dark:bg-[#1E3752]" },
                { label: "Full Moon Cycles 🌙", val: `${res.moonCycles}`, tint: "bg-[#ECE8FF] dark:bg-[#2E2759]" },
                { label: "Est. Hours Asleep 😴", val: formatInteger(res.sleepHours), tint: "bg-[#E4F8EC] dark:bg-[#1D3E2E]" },
              ].map((item) => (
                <div key={item.label} className={`rounded-2xl p-4 ${item.tint}`}>
                  <p className="text-xs font-extrabold text-[#5E597B] dark:text-[#C5BFE3]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {item.val}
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
