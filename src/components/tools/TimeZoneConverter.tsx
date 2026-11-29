"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Globe } from "lucide-react";
import {
  POPULAR_TIMEZONES,
  convertTimeZone,
} from "@/lib/calculators/converters";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function TimeZoneConverter() {
  const [dateIso, setDateIso] = useState(() => getTodayLocalIso());
  const [time24, setTime24] = useState("");
  const [fromTz, setFromTz] = useState("America/New_York");
  const [toTz, setToTz] = useState("Europe/London");

  const calculation = useMemo(
    () => convertTimeZone(dateIso, time24, fromTz, toTz),
    [dateIso, time24, fromTz, toTz]
  );

  const tzOptions = useMemo(
    () => POPULAR_TIMEZONES.map((z) => ({ value: z.id, label: z.label })),
    []
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Meeting / Travel Time
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ClayDatePicker
            label="Date"
            value={dateIso}
            onChange={setDateIso}
          />
          <InputField
            label="Time"
            type="time"
            value={time24}
            onChange={(e) => setTime24(e.target.value)}
          />
        </div>

        <UnitSelect
          label="From Time Zone"
          value={fromTz}
          options={tzOptions}
          onChange={(e) => setFromTz(e.target.value)}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFromTz(toTz);
              setToTz(fromTz);
            }}
            aria-label="Swap time zones"
            className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#7C5CFC]"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <UnitSelect
          label="To Time Zone"
          value={toTz}
          options={tzOptions}
          onChange={(e) => setToTz(e.target.value)}
        />
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Converted Local Time"
          hasError={!calculation.ok}
          emptyMessage={
            time24.trim() === "" || dateIso.trim() === ""
              ? "Pick a date and time to convert between time zones."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `${time24} (${fromTz}) = ${calculation.targetTime12} (${calculation.targetTime24}) on ${calculation.targetDateFormatted} (${calculation.targetTzAbbr})`
              : ""
          }
          onReset={() => {
            setDateIso(getTodayLocalIso());
            setTime24("");
            setFromTz("America/New_York");
            setToTz("Europe/London");
          }}
          badge={
            calculation.ok && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {calculation.hourDiffLabel} • {calculation.dayShiftLabel}
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <div className="flex flex-wrap items-baseline gap-3">
                <span>{calculation.targetTime12}</span>
                <span className="text-xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  ({calculation.targetTime24})
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                {calculation.targetDateFormatted} •{" "}
                <strong>{calculation.targetTzAbbr}</strong> (from{" "}
                {calculation.sourceTzAbbr})
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
