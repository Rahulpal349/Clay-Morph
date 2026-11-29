"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { type RpsMove, chooseAdaptiveRpsMove } from "@/lib/fun/games";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const MOVES: Array<{ id: RpsMove; label: string; emoji: string }> = [
  { id: "rock", label: "Rock", emoji: "✊" },
  { id: "paper", label: "Paper", emoji: "✋" },
  { id: "scissors", label: "Scissors", emoji: "✌️" },
];

function pickFairMove(): RpsMove {
  return MOVES[Math.floor(Math.random() * 3)].id;
}

export default function RockPaperScissors() {
  const [aiMode, setAiMode] = useState<"adaptive" | "random">("adaptive");
  const [animating, setAnimating] = useState(false);
  const [playerMove, setPlayerMove] = useState<RpsMove | null>(null);
  const [cpuMove, setCpuMove] = useState<RpsMove | null>(null);
  const [outcome, setOutcome] = useState<"win" | "lose" | "draw" | null>(null);
  const [scores, setScores] = useState({ wins: 0, losses: 0, draws: 0 });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useLocalState("claytools:rps_best", 0);
  const historyRef = useRef<RpsMove[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const play = (choice: RpsMove) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setAnimating(true);
    setOutcome(null);

    timerRef.current = window.setTimeout(() => {
      const cpu =
        aiMode === "adaptive"
          ? chooseAdaptiveRpsMove(historyRef.current)
          : pickFairMove();

      historyRef.current = [...historyRef.current.slice(-24), choice];

      let res: "win" | "lose" | "draw" = "draw";
      if (
        (choice === "rock" && cpu === "scissors") ||
        (choice === "paper" && cpu === "rock") ||
        (choice === "scissors" && cpu === "paper")
      ) {
        res = "win";
      } else if (choice !== cpu) {
        res = "lose";
      }

      setPlayerMove(choice);
      setCpuMove(cpu);
      setOutcome(res);
      setScores((prev) => ({
        wins: prev.wins + (res === "win" ? 1 : 0),
        losses: prev.losses + (res === "lose" ? 1 : 0),
        draws: prev.draws + (res === "draw" ? 1 : 0),
      }));
      if (res === "win") {
        setStreak((s) => {
          const ns = s + 1;
          if (ns > bestStreak) setBestStreak(ns);
          return ns;
        });
      } else if (res === "lose") {
        setStreak(0);
      }
      setAnimating(false);
      timerRef.current = null;
    }, 580);
  };

  const getEmoji = (m: RpsMove | null) =>
    m ? MOVES.find((x) => x.id === m)?.emoji ?? "✊" : "✊";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Choose Your Move
          </h2>
          <button
            type="button"
            onClick={() => {
              historyRef.current = [];
              setPlayerMove(null);
              setCpuMove(null);
              setOutcome(null);
              setStreak(0);
              setScores({ wins: 0, losses: 0, draws: 0 });
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5E597B] hover:text-[#1E1B3A] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: "adaptive", label: "🧠 Mind-Reader AI" },
              { id: "random", label: "🎲 Pure Random" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setAiMode(m.id)}
              className={`min-h-10 cursor-pointer rounded-2xl px-3 py-1.5 text-xs font-extrabold transition-all ${
                aiMode === m.id
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {MOVES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => play(m.id)}
              disabled={animating}
              className="clay-card-interactive flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#7C5CFC]/15 bg-[#FAF9FF] p-3 transition-all active:scale-95 disabled:opacity-60 dark:border-[#A78BFA]/20 dark:bg-[#1B1735]"
            >
              <span className="text-3xl" aria-hidden="true">{m.emoji}</span>
              <span className="text-xs font-black text-[#1E1B3A] dark:text-white">
                {m.label}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F8F6FF] p-3.5 text-center dark:bg-[#1B1735]">
          <div>
            <p className="text-[11px] font-extrabold text-[#15803D] dark:text-[#86EFAC]">Wins</p>
            <p className="text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">{scores.wins}</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#5E597B] dark:text-[#B4AED6]">Draws</p>
            <p className="text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">{scores.draws}</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#BE123C] dark:text-[#FDA4AF]">Losses</p>
            <p className="text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">{scores.losses}</p>
          </div>
        </div>

        <p className="text-center text-xs font-extrabold text-[#593CE0] dark:text-[#C4B5FD]">
          🔥 Win Streak: {streak} • Best: {bestStreak}
        </p>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex flex-col items-center justify-center py-8 text-center">
        <div className="flex w-full max-w-sm items-center justify-around gap-4">
          <div className="flex flex-col items-center">
            <span className="text-xs font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
              You
            </span>
            <div
              className={`mt-2 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#ECE8FF] text-5xl shadow-sm dark:bg-[#2E2759] ${
                animating ? "animate-rps-pump" : outcome === "win" ? "ring-4 ring-[#22C55E]" : ""
              }`}
            >
              {animating ? "✊" : getEmoji(playerMove)}
            </div>
          </div>

          <span className="text-xl font-black text-[#593CE0] dark:text-[#C4B5FD]">
            VS
          </span>

          <div className="flex flex-col items-center">
            <span className="text-xs font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
              CPU
            </span>
            <div
              className={`mt-2 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#FFE8F0] text-5xl shadow-sm dark:bg-[#462134] ${
                animating ? "animate-rps-pump" : outcome === "lose" ? "ring-4 ring-[#EC4899]" : ""
              }`}
            >
              {animating ? "✊" : getEmoji(cpuMove)}
            </div>
          </div>
        </div>

        <div className="mt-6 min-h-10">
          {animating ? (
            <p className="text-xl font-black text-[#593CE0] dark:text-[#C4B5FD]">
              Rock… Paper… Scissors…
            </p>
          ) : outcome ? (
            <p
              className={`animate-tile-pop text-2xl font-black ${
                outcome === "win"
                  ? "text-[#15803D] dark:text-[#86EFAC]"
                  : outcome === "lose"
                    ? "text-[#BE123C] dark:text-[#FDA4AF]"
                    : "text-[#5E597B] dark:text-[#C5BFE3]"
              }`}
            >
              {outcome === "win"
                ? "🎉 You Win!"
                : outcome === "lose"
                  ? "😅 CPU Outsmarted You!"
                  : "🤝 It's a Draw!"}
            </p>
          ) : (
            <p className="text-sm font-bold text-[#5E597B] dark:text-[#B4AED6]">
              {aiMode === "adaptive"
                ? "Mind-Reader AI learns your patterns—switch habits to outfox it!"
                : "Pick Rock, Paper, or Scissors to play!"}
            </p>
          )}
        </div>

        {playerMove && !animating && (
          <div className="mt-4">
            <ClayButton size="sm" onClick={() => play(playerMove)}>
              Play {MOVES.find((m) => m.id === playerMove)?.label} Again
            </ClayButton>
          </div>
        )}
      </ClayCard>
    </div>
  );
}
