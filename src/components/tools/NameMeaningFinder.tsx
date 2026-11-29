"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { analyzeNameMeaning } from "@/lib/fun/personality";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function NameMeaningFinder() {
  const [name, setName] = useState("");
  const clean = name.trim();
  const profile = useMemo(() => (clean ? analyzeNameMeaning(clean) : null), [clean]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Enter a Name
        </h2>
        <InputField
          label="First Name or Nickname"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aarav, Elena, Maya"
          leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
        />
        <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          Analyzes phonetic cadence, ruling expression number, elemental aura, and signature personality strengths.
        </p>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Name Vibe & Meaning"
          hasError={!profile}
          emptyMessage="Type any name on the left to reveal its personality profile."
          copyText={profile ? `${clean}: ${profile.coreTrait} (${profile.originVibe}) — ${profile.summary}` : ""}
          onReset={() => setName("")}
          badge={
            profile && (
              <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                {profile.element}
              </span>
            )
          }
          primaryDisplay={
            profile ? (
              <span className="text-2xl sm:text-3xl">{profile.coreTrait}</span>
            ) : (
              "—"
            )
          }
          subtitle={profile?.summary}
        >
          {profile && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
                    Origin Aura
                  </p>
                  <p className="mt-1 text-sm font-black text-[#1E1B3A] dark:text-white">
                    {profile.originVibe}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
                    Ruling Number
                  </p>
                  <p className="mt-1 text-sm font-black text-[#5537DF] dark:text-[#C4B5FD]">
                    #{profile.rulingNumber}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.strengths.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                  >
                    ✨ {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
