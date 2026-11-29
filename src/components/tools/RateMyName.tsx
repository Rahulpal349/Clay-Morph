"use client";

import { useMemo, useState } from "react";
import { Award } from "lucide-react";
import { rateNameScore } from "@/lib/fun/personality";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RateMyName() {
  const [name, setName] = useState("");
  const clean = name.trim();
  const res = useMemo(() => (clean ? rateNameScore(clean) : null), [clean]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Check Your Score
        </h2>
        <InputField
          label="Name to Rate"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type any name or brand..."
          leftIcon={<Award className="h-4 w-4" aria-hidden="true" />}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Name Score (out of 100)"
          hasError={!res}
          emptyMessage="Enter a name on the left to calculate its playful score out of 100."
          copyText={res ? `${clean}: ${res.score}/100 (${res.badge})` : ""}
          onReset={() => setName("")}
          badge={
            res && (
              <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                {res.badge}
              </span>
            )
          }
          primaryDisplay={
            res ? (
              <span className="tabular-nums">
                <AnimatedNumber value={res.score} formatter={(v) => `${Math.round(v)} / 100`} />
              </span>
            ) : (
              "—"
            )
          }
        >
          {res && (
            <div className="space-y-2.5">
              {[
                { label: "Memorability", val: res.memorability },
                { label: "Phonetic Rhythm", val: res.rhythm },
                { label: "Uniqueness", val: res.uniqueness },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-extrabold text-[#5E597B] dark:text-[#C5BFE3]">
                    <span>{bar.label}</span>
                    <span>{bar.val}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#EFEAFF] dark:bg-[#2A244D]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8B6DFF] to-[#6341EC] transition-all duration-500"
                      style={{ width: `${bar.val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
