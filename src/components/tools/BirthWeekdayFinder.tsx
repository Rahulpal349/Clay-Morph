"use client";

import { useMemo, useState } from "react";
import { Calendar } from "lucide-react";
import { getBirthdayFunFacts } from "@/lib/fun/date-fun";
import { getVisibleError } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { ResultCard } from "@/components/ui/ResultCard";

const DAY_VIBES: Record<string, string> = {
  Sunday: "Relaxed solar spirit — thrives in warmth, creativity, and calm reflection.",
  Monday: "Curious lunar energy — empathetic, intuitive, and emotionally observant.",
  Tuesday: "Bold starter energy — decisive, energetic, and driven to build.",
  Wednesday: "Sharp communicator — witty, adaptable, and forever curious.",
  Thursday: "Big-picture optimist — generous, adventurous, and philosophical.",
  Friday: "Artistic harmonizer — appreciates beauty, humor, and close friends.",
  Saturday: "Steady architect — reliable, wise, and quietly ambitious.",
};

export default function BirthWeekdayFinder() {
  const [dateIso, setDateIso] = useState("");
  const calc = useMemo(
    () => (dateIso ? getBirthdayFunFacts(dateIso) : null),
    [dateIso]
  );
  const res = calc && calc.ok ? calc : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Select Any Date
        </h2>
        <ClayDatePicker
          label="Birth Date (or Historic Date)"
          value={dateIso}
          onChange={setDateIso}
          leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(dateIso, calc && !calc.ok ? calc.error : undefined)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Day of the Week"
          hasError={!res}
          emptyMessage="Pick a date on the left to reveal its exact weekday."
          copyText={res ? `${dateIso} was a ${res.weekday}` : ""}
          onReset={() => setDateIso("")}
          primaryDisplay={res ? <span className="animate-tile-pop">{res.weekday}</span> : "—"}
          subtitle={res ? DAY_VIBES[res.weekday] : undefined}
        />
      </div>
    </div>
  );
}
