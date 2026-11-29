"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Dices, Sparkles } from "lucide-react";
import { rollDice } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const DICE_TYPES = [4, 6, 8, 10, 12, 20, 100] as const;
const ROLL_DURATION_MS = 600;
const TICK_INTERVAL_MS = 85;

const D6_PIP_MAP: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function randomPreviewArray(count: number, sides: number): number[] {
  return Array.from(
    { length: count },
    () => Math.floor(Math.random() * sides) + 1
  );
}

interface ClayDieProps {
  value: number;
  sides: number;
  index: number;
  isRolling: boolean;
  onClick: () => void;
}

function ClayDie({ value, sides, index, isRolling, onClick }: ClayDieProps) {
  const uid = useId().replace(/:/g, "");
  const isMaxRoll = !isRolling && value === sides && sides > 4;
  const isCritOne = !isRolling && value === 1 && sides === 20;

  const animClass = isRolling
    ? sides === 100
      ? "animate-dice-orbital"
      : index % 2 === 0
        ? "animate-dice-tumble-a"
        : "animate-dice-tumble-b"
    : "animate-dice-settle";

  const animStyle = isRolling
    ? { animationDelay: `${Math.min(index, 6) * 35}ms` }
    : { animationDelay: `${Math.min(index, 6) * 20}ms` };

  // Classic d6 cube face with tactile raised pips
  if (sides === 6) {
    const activePips = D6_PIP_MAP[value] ?? [];
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`d6 rolled ${value}. Tap to re-roll`}
        style={animStyle}
        className={`group relative grid h-16 w-16 cursor-pointer grid-cols-3 grid-rows-3 place-items-center rounded-[18px] border border-[#7C5CFC]/20 bg-gradient-to-br from-white via-[#F6F3FF] to-[#E6DFFF] p-2.5 shadow-[0_10px_20px_-8px_rgba(89,60,224,0.35),inset_0_2px_4px_rgba(255,255,255,0.95),inset_0_-3px_6px_rgba(124,92,252,0.12)] transition-shadow hover:shadow-[0_12px_24px_-6px_rgba(124,92,252,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:border-[#A78BFA]/25 dark:from-[#30285C] dark:via-[#28214D] dark:to-[#1E183D] dark:shadow-[0_10px_20px_-8px_rgba(4,3,12,0.7),inset_0_1px_2px_rgba(255,255,255,0.12)] ${animClass}`}
      >
        {Array.from({ length: 9 }, (_, cellIdx) => {
          const filled = activePips.includes(cellIdx);
          return (
            <span
              key={cellIdx}
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full transition-transform duration-150 ${
                filled
                  ? value === 1
                    ? "bg-gradient-to-br from-[#F43F5E] to-[#BE123C] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]"
                    : "bg-gradient-to-br from-[#7C5CFC] to-[#4C2ED9] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] dark:from-[#C4B5FD] dark:to-[#8B6DFF]"
                  : "opacity-0"
              }`}
            />
          );
        })}
      </button>
    );
  }

  // d100 Percentile Circular Clay Token
  if (sides === 100) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`d100 rolled ${value}. Tap to re-roll`}
        style={animStyle}
        className={`relative flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#FDA4AF]/70 bg-gradient-to-br from-[#FFF0F6] via-[#FFE0ED] to-[#FBCFE8] text-[#9D174D] shadow-[0_10px_20px_-8px_rgba(219,39,119,0.38),inset_0_3px_6px_rgba(255,255,255,0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:border-[#F472B6]/40 dark:from-[#4C2038] dark:to-[#321426] dark:text-[#FBCFE8] ${animClass}`}
      >
        <span className="flex h-12 w-12 flex-col items-center justify-center rounded-full border border-dashed border-[#DB2777]/35 dark:border-[#F9A8D4]/35">
          <span className="text-lg leading-none font-black tabular-nums">
            {value}
          </span>
          <span className="text-[8px] font-black tracking-widest uppercase opacity-75">
            %
          </span>
        </span>
      </button>
    );
  }

  // Polyhedral vector die faces (d4 triangle, d8 diamond, d10 kite, d12 pentagon, d20 hexagon)
  const shapeSpec: Record<
    number,
    {
      points: string;
      facetLines: string[];
      gradStart: string;
      gradEnd: string;
      stroke: string;
      textClass: string;
      textOffsetY?: string;
    }
  > = {
    4: {
      points: "32,5 59,54 5,54",
      facetLines: ["M32 5 L32 39 M32 39 L5 54 M32 39 L59 54"],
      gradStart: "#FFF1E6",
      gradEnd: "#FFBE98",
      stroke: "#EA580C",
      textClass: "text-[#9A3412] dark:text-[#FED7AA]",
      textOffsetY: "pt-3",
    },
    8: {
      points: "32,3 59,32 32,61 5,32",
      facetLines: ["M5 32 L59 32 M32 3 L32 61"],
      gradStart: "#E8F6FF",
      gradEnd: "#9CD4FF",
      stroke: "#0284C7",
      textClass: "text-[#075985] dark:text-[#BAE6FD]",
    },
    10: {
      points: "32,3 57,26 48,57 16,57 7,26",
      facetLines: ["M32 3 L16 42 L32 57 L48 42 Z", "M7 26 L16 42", "M57 26 L48 42"],
      gradStart: "#E6FAEE",
      gradEnd: "#8CE8B2",
      stroke: "#16A34A",
      textClass: "text-[#14532D] dark:text-[#BBF7D0]",
    },
    12: {
      points: "32,4 58,23 48,55 16,55 6,23",
      facetLines: [
        "M32 14 L46 25 L41 42 L23 42 L18 25 Z",
        "M32 4 L32 14 M58 23 L46 25 M48 55 L41 42 M16 55 L23 42 M6 23 L18 25",
      ],
      gradStart: "#FFF8DC",
      gradEnd: "#FFD66B",
      stroke: "#D97706",
      textClass: "text-[#78350F] dark:text-[#FEF08A]",
    },
    20: {
      points: "32,3 58,17 58,47 32,61 6,47 6,17",
      facetLines: [
        "M32 3 L14 23 L32 50 L50 23 Z",
        "M6 17 L14 23 L6 47",
        "M58 17 L50 23 L58 47",
        "M32 50 L32 61",
      ],
      gradStart: "#F3EEFF",
      gradEnd: "#C5B4FF",
      stroke: "#6D4AF6",
      textClass: "text-[#3B1FA8] dark:text-[#EDE9FE]",
    },
  };

  const spec = shapeSpec[sides] ?? shapeSpec[20];
  const gradId = `die-grad-${sides}-${uid}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`d${sides} rolled ${value}. Tap to re-roll`}
      style={animStyle}
      className={`group relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
        isMaxRoll
          ? "ring-2 ring-[#F59E0B]/70 ring-offset-2 ring-offset-[#F4F0FF] dark:ring-offset-[#241F46]"
          : isCritOne
            ? "ring-2 ring-[#F43F5E]/55"
            : ""
      } ${animClass}`}
    >
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="h-full w-full drop-shadow-[0_8px_12px_rgba(74,58,160,0.22)] transition-transform duration-150 group-hover:scale-105"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={spec.gradStart} />
            <stop offset="100%" stopColor={spec.gradEnd} />
          </linearGradient>
        </defs>
        <polygon
          points={spec.points}
          fill={`url(#${gradId})`}
          stroke={spec.stroke}
          strokeOpacity="0.4"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {spec.facetLines.map((d, lineIdx) => (
          <path
            key={lineIdx}
            d={d}
            fill="none"
            stroke={spec.stroke}
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}
      </svg>

      <span
        className={`pointer-events-none absolute inset-0 flex items-center justify-center text-base font-black tabular-nums ${spec.textClass} ${spec.textOffsetY ?? ""}`}
      >
        {value}
      </span>
    </button>
  );
}

export default function DiceRoller() {
  const [count, setCount] = useState(2);
  const [sides, setSides] = useState(6);
  const [result, setResult] = useState<ReturnType<typeof rollDice> | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [rollCycle, setRollCycle] = useState(0);
  const [rollingConfig, setRollingConfig] = useState<{
    count: number;
    sides: number;
  }>({ count: 2, sides: 6 });
  const [previewRolls, setPreviewRolls] = useState<number[]>([]);

  const timeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  const handleRoll = (nextCount = count, nextSides = sides) => {
    clearTimers();

    const finalRoll = rollDice(nextCount, nextSides);
    setRollingConfig({ count: nextCount, sides: nextSides });
    setPreviewRolls(randomPreviewArray(nextCount, nextSides));
    setRollCycle((c) => c + 1);
    setIsRolling(true);

    intervalRef.current = window.setInterval(() => {
      setPreviewRolls(randomPreviewArray(nextCount, nextSides));
    }, TICK_INTERVAL_MS);

    timeoutRef.current = window.setTimeout(() => {
      clearTimers();
      setIsRolling(false);
      setResult(finalRoll);
    }, ROLL_DURATION_MS);
  };

  const handleReset = () => {
    clearTimers();
    setIsRolling(false);
    setCount(2);
    setSides(6);
    setPreviewRolls([]);
    setResult(null);
  };

  const settledOk = Boolean(!isRolling && result && result.ok);
  const activeRolls = isRolling
    ? previewRolls
    : result && result.ok
      ? result.rolls
      : [];
  const activeSides = isRolling ? rollingConfig.sides : sides;
  const displayCount = isRolling ? rollingConfig.count : count;

  const showResultStage = Boolean(isRolling || result);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="space-y-5 md:col-span-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Dice Setup
        </h2>

        <div>
          <p className="mb-2 text-xs font-extrabold tracking-wide text-[#615B80] uppercase dark:text-[#B4AED6]">
            Die Type (d{sides})
          </p>
          <div className="flex flex-wrap gap-2">
            {DICE_TYPES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSides(s);
                  handleRoll(count, s);
                }}
                className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all active:scale-95 ${
                  sides === s
                    ? "bg-[#6D4AF6] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                    : "bg-[#F4F1FF] text-[#4F4A6D] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                d{s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="dice-count"
            className="text-xs font-extrabold tracking-wide text-[#615B80] uppercase dark:text-[#B4AED6]"
          >
            Number of Dice: {count}
          </label>
          <input
            id="dice-count"
            type="range"
            min={1}
            max={12}
            value={count}
            onChange={(e) => {
              const next = Number(e.target.value);
              setCount(next);
              handleRoll(next, sides);
            }}
            className="mt-2 w-full cursor-pointer accent-[#7C5CFC]"
          />
        </div>

        <ClayButton onClick={() => handleRoll()} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Dices className="h-4 w-4" aria-hidden="true" />
            <span>
              {isRolling ? `Rolling ${displayCount}d${activeSides}…` : `Roll ${count}d${sides}`}
            </span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Dice Roll Total"
          hasError={!showResultStage || (!isRolling && result !== null && !result.ok)}
          emptyMessage={
            !result
              ? "Choose your dice setup and click Roll."
              : !result.ok
                ? result.error
                : ""
          }
          copyText={
            settledOk && result && result.ok
              ? `Rolled ${count}d${sides}: [${result.rolls.join(", ")}] = ${result.total}`
              : ""
          }
          onReset={handleReset}
          badge={
            isRolling ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                <Sparkles className="h-3 w-3 animate-spin" aria-hidden="true" />
                Rolling {displayCount}d{activeSides}…
              </span>
            ) : (
              settledOk && (
                <span className="rounded-full bg-[#F4E8FF] px-3 py-1 text-xs font-extrabold text-[#6D28D9] dark:bg-[#3A2252] dark:text-[#D8B4FE]">
                  {count}d{sides}
                </span>
              )
            )
          }
          primaryDisplay={
            isRolling ? (
              <span className="text-2xl font-black text-[#593CE0] dark:text-[#C4B5FD]">
                Rolling dice…
              </span>
            ) : settledOk && result && result.ok ? (
              <span className="tabular-nums">{result.total}</span>
            ) : (
              "—"
            )
          }
          subtitle={
            isRolling
              ? `Tossing ${displayCount} × d${activeSides} in the tray…`
              : settledOk && result && result.ok
                ? `Average roll: ${(result.total / result.rolls.length).toFixed(2)} • Tap any die to roll again`
                : undefined
          }
        >
          {activeRolls.length > 0 && (
            <div
              key={isRolling ? `roll-${rollCycle}` : `landed-${rollCycle}`}
              className="flex flex-wrap justify-center gap-3 py-1 sm:justify-start"
            >
              {activeRolls.map((val, idx) => (
                <ClayDie
                  key={`${idx}-${activeSides}`}
                  value={val}
                  sides={activeSides}
                  index={idx}
                  isRolling={isRolling}
                  onClick={() => handleRoll()}
                />
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
