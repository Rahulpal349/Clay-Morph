"use client";

import { useMemo, useState } from "react";
import { Cake } from "lucide-react";
import { calculatePlanetaryAges } from "@/lib/fun/date-fun";
import { formatInteger, formatNumber } from "@/lib/format";
import { getTodayLocalIso, getVisibleError } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { ResultCard } from "@/components/ui/ResultCard";

export default function AgeOnPlanets() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [birthIso, setBirthIso] = useState("");
  const calc = useMemo(
    () => (birthIso ? calculatePlanetaryAges(birthIso) : null),
    [birthIso]
  );

  const okRes = calc && calc.ok ? calc : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Your Earth Birthday
        </h2>
        <ClayDatePicker
          label="Date of Birth"
          value={birthIso}
          max={todayIso}
          onChange={setBirthIso}
          leftIcon={<Cake className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(birthIso, calc && !calc.ok ? calc.error : undefined)}
        />
        <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          Each planet takes a different number of Earth days to orbit the Sun — see how young you are on Jupiter!
        </p>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Solar System Ages"
          hasError={!okRes}
          emptyMessage="Pick your date of birth to calculate your age across all 8 planets."
          copyText={
            okRes
              ? okRes.planets
                  .map((p) => `${p.planet}: ${p.ageYears.toFixed(2)} yrs`)
                  .join(" • ")
              : ""
          }
          onReset={() => setBirthIso("")}
          primaryDisplay={
            okRes ? (
              <span className="text-2xl font-black sm:text-3xl">
                {formatNumber(okRes.planets[2].ageYears, { maximumFractionDigits: 2 })} Earth Years
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            okRes
              ? `${formatInteger(okRes.earthDays)} Earth days orbiting the Sun`
              : undefined
          }
        >
          {okRes && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {okRes.planets.map((p, idx) => (
                <div
                  key={p.planet}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={`animate-tile-pop rounded-2xl bg-gradient-to-br p-3.5 shadow-xs dark:from-[#252046] dark:to-[#1E193B] ${p.accent}`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E1B3A] dark:text-white">
                    <span aria-hidden="true">{p.emoji}</span>
                    <span>{p.planet}</span>
                  </div>
                  <p className="mt-1.5 text-lg font-black text-[#5537DF] tabular-nums dark:text-[#C4B5FD]">
                    {formatNumber(p.ageYears, { maximumFractionDigits: 2 })} yrs
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#5E597B] dark:text-[#B4AED6]">
                    Next bday: {formatInteger(p.nextBirthdayDays)}d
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
