"use client";

import { useState } from "react";
import { CheckCircle2, Trophy } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const CHALLENGES = [
  { title: "Drink 2 full glasses of water before checking social feeds", category: "Wellness" },
  { title: "Clear 15 unused browser tabs or old screenshots", category: "Focus" },
  { title: "Take a 12-minute outdoor walk without headphones", category: "Mindfulness" },
  { title: "Send a genuine thank-you message to someone helpful", category: "Kindness" },
  { title: "Stretch your neck, shoulders, and wrists for 5 minutes", category: "Health" },
  { title: "Write down 3 concrete wins you want to finish before dinner", category: "Productivity" },
];

export default function DailyChallengeGenerator() {
  const { index: idx, drawNext } = useShuffleDeck(CHALLENGES.length, "daily-challenge");
  const [completedCount, setCompletedCount] = useLocalState("claytools:challenge_wins", 0);
  const [doneThisOne, setDoneThisOne] = useState(false);

  const current = CHALLENGES[idx] ?? CHALLENGES[0];

  const rollNext = () => {
    setDoneThisOne(false);
    drawNext();
  };

  const completeIt = () => {
    if (doneThisOne) return;
    setDoneThisOne(true);
    setCompletedCount((c) => c + 1);
  };

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
          {current.category} Challenge
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DC] px-3 py-1 text-xs font-black text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]">
          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
          Completed: {completedCount}
        </span>
      </div>

      <div
        key={idx}
        className={`animate-tile-pop rounded-3xl p-7 ${
          doneThisOne
            ? "bg-[#E4F8EC] dark:bg-[#1D3E2E]"
            : "bg-gradient-to-br from-[#F4F0FF] to-[#E9E2FF] dark:from-[#2A2450] dark:to-[#1F1A3D]"
        }`}
      >
        <p className="text-xl leading-snug font-black text-[#1E1B3A] sm:text-2xl dark:text-white">
          {current.title}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <ClayButton
          onClick={completeIt}
          disabled={doneThisOne}
          variant={doneThisOne ? "secondary" : "primary"}
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{doneThisOne ? "Challenge Completed!" : "Mark Completed"}</span>
          </span>
        </ClayButton>
        <ClayButton variant="secondary" onClick={rollNext} withArrow>
          New Challenge
        </ClayButton>
      </div>
    </ClayCard>
  );
}
