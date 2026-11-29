"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Undo2 } from "lucide-react";
import {
  type MoveDirection,
  canMove2048,
  init2048Board,
  move2048Board,
  spawn2048Tile,
} from "@/lib/fun/games";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const TILE_COLORS: Record<number, string> = {
  0: "bg-[#EAE5FA] dark:bg-[#231E42]",
  2: "bg-white text-[#1E1B3A] dark:bg-[#2E2759] dark:text-white",
  4: "bg-[#E5F3FF] text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]",
  8: "bg-[#FFEDE0] text-[#C2410C] dark:bg-[#472B1C] dark:text-[#FDBA74]",
  16: "bg-[#FFE8F0] text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]",
  32: "bg-[#FFD4C4] text-[#9A3412] dark:bg-[#5E2818] dark:text-[#FDBA74]",
  64: "bg-[#FB7185] text-white",
  128: "bg-[#FBBF24] text-[#78350F]",
  256: "bg-[#F59E0B] text-white",
  512: "bg-[#8B5CF6] text-white",
  1024: "bg-[#6D4AF6] text-white",
  2048: "bg-gradient-to-br from-[#FDE047] to-[#EA580C] text-white",
};

const SSR_BOARD = [2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0];

export default function Game2048() {
  const [board, setBoard] = useState<number[]>(SSR_BOARD);
  const [score, setScore] = useState(0);
  const [prevSnap, setPrevSnap] = useState<{ board: number[]; score: number } | null>(
    null
  );
  const [bestScore, setBestScore] = useLocalState("claytools:2048_best", 0);
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  // Deal a unique random opening board client-side so every visit varies
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setBoard(init2048Board());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const performMove = useCallback(
    (dir: MoveDirection) => {
      const { next, moved, scoreGained } = move2048Board(board, dir);
      if (!moved) return;
      setPrevSnap({ board: [...board], score });
      const withSpawn = spawn2048Tile(next);
      const nextScore = score + scoreGained;
      setBoard(withSpawn);
      setScore(nextScore);
      if (nextScore > bestScore) setBestScore(nextScore);
    },
    [board, score, bestScore, setBestScore]
  );

  const handleUndo = () => {
    if (!prevSnap) return;
    setBoard(prevSnap.board);
    setScore(prevSnap.score);
    setPrevSnap(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") {
        e.preventDefault();
        performMove("left");
      } else if (e.key === "ArrowRight" || e.key === "d") {
        e.preventDefault();
        performMove("right");
      } else if (e.key === "ArrowUp" || e.key === "w") {
        e.preventDefault();
        performMove("up");
      } else if (e.key === "ArrowDown" || e.key === "s") {
        e.preventDefault();
        performMove("down");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [performMove]);

  const gameOver = !canMove2048(board);
  const won2048 = board.some((v) => v >= 2048);

  const reset = () => {
    setBoard(init2048Board());
    setScore(0);
    setPrevSnap(null);
  };

  return (
    <ClayCard className="mx-auto max-w-md space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2.5">
          <div className="rounded-2xl bg-[#F4F1FF] px-3.5 py-1.5 dark:bg-[#1B1735]">
            <p className="text-[10px] font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
              Score
            </p>
            <p className="text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
              {score}
            </p>
          </div>
          <div className="rounded-2xl bg-[#ECE8FF] px-3.5 py-1.5 dark:bg-[#2E2759]">
            <p className="text-[10px] font-extrabold text-[#5537DF] uppercase dark:text-[#C4B5FD]">
              Best
            </p>
            <p className="text-base font-black text-[#5537DF] tabular-nums dark:text-[#C4B5FD]">
              {bestScore}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <ClayButton size="sm" variant="soft" onClick={handleUndo} disabled={!prevSnap}>
            <span className="inline-flex items-center gap-1">
              <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Undo</span>
            </span>
          </ClayButton>
          <ClayButton size="sm" variant="secondary" onClick={reset}>
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New</span>
            </span>
          </ClayButton>
        </div>
      </div>

      {won2048 && (
        <div className="animate-tile-pop rounded-2xl bg-[#FFF3DC] p-2.5 text-center text-xs font-black text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]">
          🏆 You reached 2048! Keep merging for a higher score!
        </div>
      )}

      {gameOver && (
        <div className="animate-tile-pop rounded-2xl bg-[#FFE8F0] p-2.5 text-center text-xs font-black text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]">
          No moves remaining! Undo or tap New to try again.
        </div>
      )}

      <div
        className="grid grid-cols-4 gap-2.5 rounded-3xl bg-[#DFD7FA] p-3 touch-none dark:bg-[#17132E]"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchRef.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchRef.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchRef.current.x;
          const dy = t.clientY - touchRef.current.y;
          if (Math.abs(dx) > 20 || Math.abs(dy) > 20) {
            if (Math.abs(dx) > Math.abs(dy)) {
              performMove(dx > 0 ? "right" : "left");
            } else {
              performMove(dy > 0 ? "down" : "up");
            }
          }
          touchRef.current = null;
        }}
      >
        {board.map((val, idx) => (
          <div
            key={`${idx}-${val}`}
            className={`flex aspect-square items-center justify-center rounded-2xl text-xl font-black shadow-xs tabular-nums sm:text-2xl ${
              val > 0 ? "animate-tile-pop" : ""
            } ${TILE_COLORS[val] ?? "bg-[#5537DF] text-white"}`}
          >
            {val > 0 ? val : ""}
          </div>
        ))}
      </div>

      <div className="mx-auto grid w-44 grid-cols-3 gap-2">
        <div />
        <button
          type="button"
          onClick={() => performMove("up")}
          aria-label="Slide Up"
          className="clay-circle-btn flex h-11 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => performMove("left")}
          aria-label="Slide Left"
          className="clay-circle-btn flex h-11 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => performMove("down")}
          aria-label="Slide Down"
          className="clay-circle-btn flex h-11 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => performMove("right")}
          aria-label="Slide Right"
          className="clay-circle-btn flex h-11 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </ClayCard>
  );
}
