"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { pickRandomNames } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RandomNamePicker() {
  const [rawList, setRawList] = useState("");
  const [winnerCount, setWinnerCount] = useState("1");
  const [excludeWinner, setExcludeWinner] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof pickRandomNames> | null>(null);

  const handlePick = () => {
    const res = pickRandomNames(rawList, Number(winnerCount) || 1);
    setResult(res);
    if (res.ok && excludeWinner) {
      const winnerSet = new Set(res.winners);
      const remaining = rawList
        .split(/[\r\n,]+/)
        .map((n) => n.trim())
        .filter((n) => n && !winnerSet.has(n));
      setRawList(remaining.join("\n"));
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Participants List
        </h2>

        <textarea
          aria-label="Names or items separated by line or comma"
          rows={7}
          value={rawList}
          onChange={(e) => setRawList(e.target.value)}
          placeholder="One name per line or comma-separated..."
          className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
        />

        <InputField
          label="Number of Winners"
          type="text"
          inputMode="numeric"
          value={winnerCount}
          onChange={(e) => setWinnerCount(e.target.value.replace(/\D/g, ""))}
        />

        <label className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={excludeWinner}
            onChange={(e) => setExcludeWinner(e.target.checked)}
            className="accent-[#7C5CFC]"
          />
          <span>Remove picked winner(s) from list</span>
        </label>

        <ClayButton onClick={handlePick} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Pick Random Winner</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Selected Winner"
          hasError={!result || !result.ok}
          emptyMessage={
            !result
              ? "Add names on the left and click Pick Random Winner."
              : (!result.ok ? result.error : "")
          }
          copyText={result && result.ok ? result.winners.join(", ") : ""}
          onReset={() => {
            setRawList("");
            setWinnerCount("1");
            setResult(null);
          }}
          badge={
            result && result.ok && (
              <span className="rounded-full bg-[#F4E8FF] px-3 py-1 text-xs font-extrabold text-[#7E22CE] dark:bg-[#3A2252] dark:text-[#D8B4FE]">
                Pool: {result.poolSize} entries
              </span>
            )
          }
          primaryDisplay={
            result && result.ok ? <span>🎉 {result.winners.join(", ")}</span> : "—"
          }
        />
      </div>
    </div>
  );
}
