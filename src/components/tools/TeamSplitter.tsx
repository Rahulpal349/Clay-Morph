"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { splitIntoRandomTeams } from "@/lib/fun/pickers-creative";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function TeamSplitter() {
  const [rawNames, setRawNames] = useState("");
  const [teamCount, setTeamCount] = useState(2);
  const [result, setResult] = useState<ReturnType<typeof splitIntoRandomTeams> | null>(null);
  const [shuffleKey, setShuffleKey] = useState(0);

  const handleSplit = () => {
    const names = rawNames.split(/\n|,/).map((s) => s.trim()).filter(Boolean);
    setShuffleKey((k) => k + 1);
    setResult(splitIntoRandomTeams(names, teamCount));
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Players &amp; Teams
        </h2>
        <textarea
          aria-label="Player names separated by comma or new line"
          rows={6}
          value={rawNames}
          onChange={(e) => setRawNames(e.target.value)}
          placeholder="Enter player names (one per line or comma-separated)…"
          className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
        />

        <div>
          <label htmlFor="team-count" className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Number of Teams: {teamCount}
          </label>
          <input
            id="team-count"
            type="range"
            min={2}
            max={8}
            value={teamCount}
            onChange={(e) => setTeamCount(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-[#7C5CFC]"
          />
        </div>

        <ClayButton onClick={handleSplit} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Split Teams Fairly</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Generated Teams
          </h2>
          {result && result.ok && (
            <CopyButton
              text={result.teams
                .map((t, i) => `Team ${i + 1}: ${t.join(", ")}`)
                .join("\n")}
              label="Copy Teams"
            />
          )}
        </div>

        {!result ? (
          <p className="rounded-2xl bg-[#F8F6FF] p-6 text-center text-sm font-bold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B4AED6]">
            Add at least 2 names and click Split Teams Fairly.
          </p>
        ) : !result.ok ? (
          <p role="alert" className="rounded-2xl bg-[#FFE8F0] p-4 text-sm font-bold text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]">
            {result.error}
          </p>
        ) : (
          <div key={shuffleKey} className="grid gap-3 sm:grid-cols-2">
            {result.teams.map((members, idx) => (
              <div
                key={idx}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="animate-tile-pop rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]"
              >
                <p className="text-xs font-extrabold tracking-wider text-[#5537DF] uppercase dark:text-[#C4B5FD]">
                  Team {idx + 1} ({members.length})
                </p>
                <ul className="mt-2 space-y-1 text-sm font-bold text-[#1E1B3A] dark:text-white">
                  {members.map((m, mi) => (
                    <li key={mi}>• {m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </ClayCard>
    </div>
  );
}
