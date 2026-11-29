"use client";

import { useState } from "react";
import { Delete, Equal } from "lucide-react";
import { AngleMode, evaluateMathExpression } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const SCI_FUNCTIONS = [
  { label: "sin", insert: "sin(" },
  { label: "cos", insert: "cos(" },
  { label: "tan", insert: "tan(" },
  { label: "√", insert: "sqrt(" },
  { label: "log", insert: "log(" },
  { label: "ln", insert: "ln(" },
  { label: "x²", insert: "^2" },
  { label: "xʸ", insert: "^" },
  { label: "n!", insert: "!" },
  { label: "π", insert: "pi" },
  { label: "e", insert: "e" },
  { label: "|x|", insert: "abs(" },
];

const NUM_PAD = [
  ["AC", "(", ")", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "⌫", "="],
];

export default function ScientificCalculator() {
  const [expression, setExpression] = useState("");
  const [angleMode, setAngleMode] = useState<AngleMode>("deg");
  const [lastAns, setLastAns] = useState("0");

  const liveEval = evaluateMathExpression(expression, angleMode);

  const handleToken = (token: string) => {
    if (token === "AC") {
      setExpression("");
    } else if (token === "⌫") {
      setExpression((prev) => prev.slice(0, -1));
    } else if (token === "=") {
      if (liveEval.ok) {
        const formatted = formatNumber(liveEval.value, {
          useGrouping: false,
          maximumFractionDigits: 12,
        });
        setLastAns(formatted);
        setExpression(formatted);
      }
    } else {
      setExpression((prev) => prev + token);
    }
  };

  return (
    <ClayCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Angle unit"
          className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]"
        >
          {(["deg", "rad"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAngleMode(mode)}
              className={`cursor-pointer rounded-full px-4 py-1 text-xs font-extrabold uppercase transition-all ${
                angleMode === mode
                  ? "bg-[#7C5CFC] text-white"
                  : "text-[#6D688A] dark:text-[#A8A2CA]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpression((prev) => prev + lastAns)}
          className="cursor-pointer rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] hover:bg-[#E1DBFF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
        >
          ANS ({lastAns})
        </button>
      </div>

      {/* Screen */}
      <div className="mt-4 rounded-[22px] bg-[#F7F5FF] p-5 shadow-inner dark:bg-[#191632]">
        <input
          type="text"
          aria-label="Scientific expression"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="e.g. cos(60) * 10 + log(100)"
          className="w-full bg-transparent text-right font-mono text-base font-bold text-[#6D688A] focus:outline-none sm:text-lg dark:text-[#B3ACD6]"
        />
        <div className="mt-2 flex items-center justify-between gap-2">
          <CopyButton
            text={liveEval.ok ? String(liveEval.value) : ""}
            label="Copy"
            disabled={!liveEval.ok}
          />
          <p
            aria-live="polite"
            className="truncate text-right text-3xl font-black text-[#1E1B3A] tabular-nums sm:text-4xl dark:text-white"
          >
            {expression.trim() === ""
              ? "0"
              : liveEval.ok
                ? formatNumber(liveEval.value, { maximumFractionDigits: 12 })
                : "—"}
          </p>
        </div>
        {!liveEval.ok && expression.trim() && (
          <p className="mt-2 text-right text-xs font-bold text-[#E11D48] dark:text-[#FDA4AF]">
            {liveEval.error}
          </p>
        )}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        {/* Scientific Functions Pad */}
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:col-span-5 lg:grid-cols-3">
          {SCI_FUNCTIONS.map((fn) => (
            <button
              key={fn.label}
              type="button"
              onClick={() => handleToken(fn.insert)}
              className="flex h-12 cursor-pointer items-center justify-center rounded-2xl bg-[#F0ECFF] text-sm font-extrabold text-[#5B3DF0] transition-all hover:bg-[#E5DEFF] active:scale-95 dark:bg-[#2A244D] dark:text-[#C4B5FD]"
            >
              {fn.label}
            </button>
          ))}
        </div>

        {/* Standard Keypad */}
        <div className="grid grid-cols-4 gap-2.5 lg:col-span-7">
          {NUM_PAD.flat().map((btn) => {
            const isOp = ["÷", "×", "−", "+"].includes(btn);
            const isEq = btn === "=";
            const isClear = btn === "AC";
            return (
              <button
                key={btn}
                type="button"
                onClick={() => handleToken(btn)}
                aria-label={btn === "⌫" ? "Backspace" : btn === "AC" ? "All clear" : btn}
                className={`flex h-12 cursor-pointer items-center justify-center rounded-2xl text-base font-black transition-all active:scale-95 ${
                  isEq
                    ? "clay-cta text-white"
                    : isClear
                      ? "bg-[#FFE8F0] text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]"
                      : isOp
                        ? "bg-[#ECE8FF] text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                        : "bg-[#F8F6FF] text-[#1E1B3A] shadow-sm hover:bg-white dark:bg-[#252046] dark:text-white"
                }`}
              >
                {btn === "⌫" ? (
                  <Delete className="h-4 w-4" aria-hidden="true" />
                ) : btn === "=" ? (
                  <Equal className="h-4 w-4" aria-hidden="true" />
                ) : (
                  btn
                )}
              </button>
            );
          })}
        </div>
      </div>
    </ClayCard>
  );
}
