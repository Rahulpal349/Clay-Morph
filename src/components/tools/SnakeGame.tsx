"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const GRID = 16;
type Point = { x: number; y: number };
type SpeedTier = "chill" | "classic" | "turbo";

const SPEED_BASE: Record<SpeedTier, number> = {
  chill: 175,
  classic: 140,
  turbo: 105,
};

function randomFood(occupied: Point[]): Point {
  const candidates: Point[] = [];
  for (let x = 0; x < GRID; x++) {
    for (let y = 0; y < GRID; y++) {
      if (!occupied.some((p) => p.x === x && p.y === y)) {
        candidates.push({ x, y });
      }
    }
  }
  return candidates[Math.floor(Math.random() * Math.max(1, candidates.length))] ?? { x: 4, y: 4 };
}

export default function SnakeGame() {
  const [bestScore, setBestScore] = useLocalState("claytools:snake_best", 0);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "gameover">("idle");
  const [speedTier, setSpeedTier] = useState<SpeedTier>("classic");
  const [wrapWalls, setWrapWalls] = useState(false);

  const snakeRef = useRef<Point[]>([
    { x: 7, y: 8 },
    { x: 6, y: 8 },
    { x: 5, y: 8 },
  ]);
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const foodRef = useRef<Point>({ x: 11, y: 8 });
  const bonusRef = useRef<{ pos: Point; expiresAt: number } | null>(null);
  const scoreRef = useRef(0);
  const bestRef = useRef(bestScore);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    bestRef.current = bestScore;
  }, [bestScore]);

  const drawCanvas = useCallback((pulse: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = canvas.width;
    const cell = size / GRID;

    ctx.fillStyle = "#F6F3FF";
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = "rgba(124, 92, 252, 0.08)";
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cell, 0);
      ctx.lineTo(i * cell, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cell);
      ctx.lineTo(size, i * cell);
      ctx.stroke();
    }

    // Standard pulsing food apple
    const fx = foodRef.current.x * cell + cell / 2;
    const fy = foodRef.current.y * cell + cell / 2;
    const appleRadius = cell * (0.34 + 0.05 * Math.sin(pulse * 0.008));
    ctx.fillStyle = "#F43F5E";
    ctx.beginPath();
    ctx.arc(fx, fy, appleRadius, 0, Math.PI * 2);
    ctx.fill();

    // Timed Golden Bonus Berry (+3 pts)
    if (bonusRef.current) {
      const bx = bonusRef.current.pos.x * cell + cell / 2;
      const by = bonusRef.current.pos.y * cell + cell / 2;
      const br = cell * (0.36 + 0.07 * Math.cos(pulse * 0.012));
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }

    snakeRef.current.forEach((seg, idx) => {
      const isHead = idx === 0;
      const pad = isHead ? 2 : 3;
      const rx = seg.x * cell + pad;
      const ry = seg.y * cell + pad;
      const rw = cell - pad * 2;
      ctx.fillStyle = isHead ? "#593CE0" : idx % 2 === 0 ? "#7C5CFC" : "#967BFF";
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rw, isHead ? 7 : 6);
      ctx.fill();
    });
  }, []);

  // Randomize initial preview food placement on client mount
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      foodRef.current = randomFood(snakeRef.current);
      drawCanvas(0);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [drawCanvas]);

  const changeDir = useCallback((nx: number, ny: number) => {
    const cur = dirRef.current;
    if (cur.x + nx === 0 && cur.y + ny === 0) return;
    nextDirRef.current = { x: nx, y: ny };
  }, []);

  const startGame = () => {
    snakeRef.current = [
      { x: 7, y: 8 },
      { x: 6, y: 8 },
      { x: 5, y: 8 },
    ];
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    foodRef.current = randomFood(snakeRef.current);
    bonusRef.current = null;
    scoreRef.current = 0;
    setScore(0);
    setStatus("running");
  };

  useEffect(() => {
    if (status !== "running") return;

    let rafId = 0;
    let lastStep = performance.now();
    const baseMs = SPEED_BASE[speedTier];

    const stepLoop = (now: number) => {
      if (bonusRef.current && now >= bonusRef.current.expiresAt) {
        bonusRef.current = null;
      }

      const speedMs = Math.max(70, baseMs - Math.floor(scoreRef.current / 3) * 5);
      if (now - lastStep >= speedMs) {
        lastStep = now;
        dirRef.current = nextDirRef.current;
        const head = snakeRef.current[0];
        let nextX = head.x + dirRef.current.x;
        let nextY = head.y + dirRef.current.y;

        if (wrapWalls) {
          nextX = (nextX + GRID) % GRID;
          nextY = (nextY + GRID) % GRID;
        } else if (nextX < 0 || nextY < 0 || nextX >= GRID || nextY >= GRID) {
          setStatus("gameover");
          return;
        }

        const nextHead = { x: nextX, y: nextY };
        const hitSelf = snakeRef.current.some(
          (p) => p.x === nextHead.x && p.y === nextHead.y
        );
        if (hitSelf) {
          setStatus("gameover");
          return;
        }

        const ateApple =
          nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
        const ateBonus =
          bonusRef.current !== null &&
          nextHead.x === bonusRef.current.pos.x &&
          nextHead.y === bonusRef.current.pos.y;

        const nextSnake =
          ateApple || ateBonus
            ? [nextHead, ...snakeRef.current]
            : [nextHead, ...snakeRef.current.slice(0, -1)];
        snakeRef.current = nextSnake;

        if (ateApple || ateBonus) {
          const pts = ateBonus ? 3 : 1;
          const nextScore = scoreRef.current + pts;
          scoreRef.current = nextScore;
          setScore(nextScore);
          if (nextScore > bestRef.current) setBestScore(nextScore);

          if (ateApple) {
            foodRef.current = randomFood(nextSnake);
            if (!bonusRef.current && nextScore % 4 === 0 && Math.random() < 0.75) {
              bonusRef.current = {
                pos: randomFood([...nextSnake, foodRef.current]),
                expiresAt: now + 7000,
              };
            }
          }
          if (ateBonus) {
            bonusRef.current = null;
          }
        }
      }

      drawCanvas(now);
      rafId = window.requestAnimationFrame(stepLoop);
    };

    rafId = window.requestAnimationFrame(stepLoop);
    return () => window.cancelAnimationFrame(rafId);
  }, [status, speedTier, wrapWalls, setBestScore, drawCanvas]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (status !== "running") return;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        changeDir(0, -1);
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        changeDir(0, 1);
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        changeDir(-1, 0);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        changeDir(1, 0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status, changeDir]);

  return (
    <ClayCard className="mx-auto max-w-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-4 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
          <span>Score: {score}</span>
          <span className="text-[#593CE0] dark:text-[#C4B5FD]">Best: {bestScore}</span>
        </div>
        <ClayButton size="sm" onClick={startGame}>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{status === "running" ? "Restart" : "Start Snake"}</span>
          </span>
        </ClayButton>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(["chill", "classic", "turbo"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setSpeedTier(tier)}
              className={`min-h-8 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold capitalize ${
                speedTier === tier
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setWrapWalls((w) => !w)}
          className={`min-h-8 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
            wrapWalls
              ? "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]"
              : "bg-[#F4F1FF] text-[#5E597B] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
          }`}
        >
          Portal Walls: {wrapWalls ? "On" : "Off"}
        </button>
      </div>

      <div
        className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-3xl border-2 border-[#7C5CFC]/20 shadow-inner touch-none"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStartRef.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStartRef.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStartRef.current.x;
          const dy = t.clientY - touchStartRef.current.y;
          if (Math.abs(dx) > 20 || Math.abs(dy) > 20) {
            if (Math.abs(dx) > Math.abs(dy)) changeDir(dx > 0 ? 1 : -1, 0);
            else changeDir(0, dy > 0 ? 1 : -1);
          }
          touchStartRef.current = null;
        }}
      >
        <canvas ref={canvasRef} width={320} height={320} className="h-full w-full" />
        {status !== "running" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/55 p-4 text-center text-white backdrop-blur-xs">
            <p className="text-2xl font-black">
              {status === "gameover" ? `Game Over! Score: ${score}` : "Clay Snake"}
            </p>
            <p className="mt-1 text-xs font-bold text-white/90">
              Eat red apples (+1) &amp; golden bonus berries (+3)!
            </p>
            <ClayButton className="mt-4" onClick={startGame} withArrow>
              {status === "gameover" ? "Play Again" : "Play Now"}
            </ClayButton>
          </div>
        )}
      </div>

      <div className="mx-auto grid w-44 grid-cols-3 gap-2">
        <div />
        <button
          type="button"
          onClick={() => changeDir(0, -1)}
          aria-label="Move Up"
          className="clay-circle-btn flex h-12 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => changeDir(-1, 0)}
          aria-label="Move Left"
          className="clay-circle-btn flex h-12 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => changeDir(0, 1)}
          aria-label="Move Down"
          className="clay-circle-btn flex h-12 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowDown className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => changeDir(1, 0)}
          aria-label="Move Right"
          className="clay-circle-btn flex h-12 items-center justify-center text-[#5537DF] active:scale-90 dark:text-[#C4B5FD]"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </ClayCard>
  );
}
