"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  bestTicTacToeAiMove,
  checkTicTacToeWinner,
} from "@/lib/fun/games";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

type Cell = "X" | "O" | null;

export default function TicTacToe() {
  const [mode, setMode] = useState<"ai-smart" | "ai-casual" | "2p">("ai-smart");
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<"X" | "O">("X");
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });
  const aiTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (aiTimerRef.current !== null) window.clearTimeout(aiTimerRef.current);
    };
  }, []);

  const result = checkTicTacToeWinner(board);

  const resetBoard = () => {
    if (aiTimerRef.current !== null) window.clearTimeout(aiTimerRef.current);
    setBoard(Array(9).fill(null));
    setTurn("X");
  };

  const applyScoreIfDone = (nextBoard: Cell[]) => {
    const check = checkTicTacToeWinner(nextBoard);
    if (check.winner === "X") setScores((s) => ({ ...s, X: s.X + 1 }));
    else if (check.winner === "O") setScores((s) => ({ ...s, O: s.O + 1 }));
    else if (check.winner === "draw") setScores((s) => ({ ...s, draw: s.draw + 1 }));
    return check;
  };

  const handleCellClick = (idx: number) => {
    if (board[idx] !== null || result.winner !== null) return;
    if (mode !== "2p" && turn === "O") return;

    const next = [...board];
    next[idx] = turn;
    setBoard(next);

    const statusAfterHuman = applyScoreIfDone(next);
    if (statusAfterHuman.winner !== null) return;

    if (mode === "2p") {
      setTurn(turn === "X" ? "O" : "X");
      return;
    }

    setTurn("O");
    aiTimerRef.current = window.setTimeout(() => {
      const emptyIndices = next
        .map((v, i) => (v === null ? i : -1))
        .filter((i) => i !== -1);
      if (emptyIndices.length === 0) return;

      const aiPick =
        mode === "ai-smart" || Math.random() < 0.45
          ? bestTicTacToeAiMove(next)
          : emptyIndices[Math.floor(Math.random() * emptyIndices.length)];

      const withAi = [...next];
      withAi[aiPick] = "O";
      setBoard(withAi);
      applyScoreIfDone(withAi);
      setTurn("X");
      aiTimerRef.current = null;
    }, 280);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Game Mode
        </h2>
        <div className="grid gap-2">
          {(
            [
              { id: "ai-smart", label: "vs Unbeatable AI" },
              { id: "ai-casual", label: "vs Casual CPU" },
              { id: "2p", label: "2 Players (Pass & Play)" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                resetBoard();
              }}
              className={`min-h-11 cursor-pointer rounded-2xl px-4 py-2 text-left text-xs font-extrabold transition-all ${
                mode === m.id
                  ? "bg-[#6D4AF6] text-white shadow-sm"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F8F6FF] p-3.5 text-center dark:bg-[#1B1735]">
          <div>
            <p className="text-[11px] font-extrabold text-[#5537DF] dark:text-[#C4B5FD]">Player X</p>
            <p className="text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">{scores.X}</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#5E597B] dark:text-[#B4AED6]">Draws</p>
            <p className="text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">{scores.draw}</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#BE185D] dark:text-[#F9A8D4]">
              {mode === "2p" ? "Player O" : "CPU O"}
            </p>
            <p className="text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">{scores.O}</p>
          </div>
        </div>

        <ClayButton onClick={resetBoard} variant="secondary" className="w-full">
          <span className="inline-flex items-center gap-2">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>New Round</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex flex-col items-center justify-center py-6">
        <div className="mb-4 text-center">
          {result.winner === "draw" ? (
            <span className="animate-tile-pop inline-block rounded-full bg-[#F4F1FF] px-4 py-1.5 text-sm font-black text-[#1E1B3A] dark:bg-[#2A244D] dark:text-white">
              🤝 Draw Game!
            </span>
          ) : result.winner ? (
            <span className="animate-tile-pop inline-block rounded-full bg-[#E4F8EC] px-4 py-1.5 text-sm font-black text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
              🏆 {result.winner} Wins!
            </span>
          ) : (
            <span className="rounded-full bg-[#ECE8FF] px-4 py-1.5 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              Turn: {turn} {mode !== "2p" && turn === "O" ? "(CPU thinking…)" : ""}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-3xl bg-[#F4F1FF] p-3.5 shadow-inner dark:bg-[#191632]">
          {board.map((cell, idx) => {
            const isWinCell = result.line?.includes(idx) ?? false;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                aria-label={`Square ${idx + 1}${cell ? `: ${cell}` : ""}`}
                className={`flex h-20 w-20 cursor-pointer items-center justify-center rounded-2xl text-4xl font-black transition-all active:scale-95 sm:h-24 sm:w-24 ${
                  isWinCell
                    ? "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white shadow-lg"
                    : "bg-white text-[#1E1B3A] shadow-sm hover:bg-[#FAF8FF] dark:bg-[#252046] dark:text-white dark:hover:bg-[#2E2859]"
                }`}
              >
                {cell && (
                  <span
                    className={`animate-tile-pop ${
                      isWinCell
                        ? "text-white"
                        : cell === "X"
                          ? "text-[#593CE0] dark:text-[#C4B5FD]"
                          : "text-[#DB2777] dark:text-[#F9A8D4]"
                    }`}
                  >
                    {cell}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </ClayCard>
    </div>
  );
}
