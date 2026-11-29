"use client";

import { useCallback, useEffect, useState } from "react";
import { Delete, Equal } from "lucide-react";
import { evaluateMathExpression } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const KEYPAD = [
  ["AC", "(", ")", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "⌫", "="],
];

export default function BasicCalculator() {
  const [expression, setExpression] = useState("");
  const [history, setHistory] = useState<Array<{ expr: string; result: string }>>([]);

  const liveEval = evaluateMathExpression(expression);

  const appendToken = useCallback((token: string) => {
    setExpression((prev) => (prev === "0" && /^\d$/.test(token) ? token : prev + token));
  }, []);

  const handleEvaluate = useCallback(() => {
    const res = evaluateMathExpression(expression);
    if (res.ok) {
      const formatted = formatNumber(res.value, { useGrouping: false, maximumFractionDigits: 10 });
      setHistory((prev) => [{ expr: expression, result: formatted }, ...prev].slice(0, 6));
      setExpression(formatted);
    }
  }, [expression]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (key === "AC") {
        setExpression("");
      } else if (key === "⌫") {
        setExpression((prev) => prev.slice(0, -1));
      } else if (key === "=") {
        handleEvaluate();
      } else {
        appendToken(key);
      }
    },
    [appendToken, handleEvaluate]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "Enter") {
        e.preventDefault();
        handleEvaluate();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleEvaluate]);

  const displayResult = expression.trim() === ""
    ? "0"
    : liveEval.ok
      ? formatNumber(liveEval.value, { maximumFractionDigits: 10 })
      : "—";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-7">
        {/* Display screen */}
        <div className="rounded-[22px] bg-[#F7F5FF] p-5 shadow-inner dark:bg-[#191632]">
          <input
            type="text"
            aria-label="Calculator expression"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="0"
            className="w-full bg-transparent text-right text-lg font-extrabold text-[#6D688A] focus:outline-none dark:text-[#B3ACD6]"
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
              {displayResult}
            </p>
          </div>
          {!liveEval.ok && expression.trim() && (
            <p className="mt-2 text-right text-xs font-bold text-[#E11D48] dark:text-[#FDA4AF]">
              {liveEval.error}
            </p>
          )}
        </div>

        {/* Tactile keypad */}
        <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3">
          {KEYPAD.flat().map((btn) => {
            const isOp = ["÷", "×", "−", "+"].includes(btn);
            const isEq = btn === "=";
            const isClear = btn === "AC";

            return (
              <button
                key={btn}
                type="button"
                onClick={() => handleKeyPress(btn)}
                aria-label={btn === "⌫" ? "Backspace" : btn === "AC" ? "All clear" : btn}
                className={`flex h-14 cursor-pointer items-center justify-center rounded-2xl text-lg font-black transition-all active:scale-95 ${
                  isEq
                    ? "clay-cta text-white"
                    : isClear
                      ? "bg-[#FFE8F0] text-[#BE185D] hover:bg-[#FFD9E7] dark:bg-[#462134] dark:text-[#F9A8D4]"
                      : isOp
                        ? "bg-[#ECE8FF] text-[#6246EA] hover:bg-[#E1DBFF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                        : "bg-[#F8F6FF] text-[#1E1B3A] shadow-[0_6px_14px_-6px_rgba(74,58,160,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white dark:bg-[#252046] dark:text-white dark:hover:bg-[#2D2754]"
                }`}
              >
                {btn === "⌫" ? (
                  <Delete className="h-5 w-5" aria-hidden="true" />
                ) : btn === "=" ? (
                  <Equal className="h-5 w-5" aria-hidden="true" />
                ) : (
                  btn
                )}
              </button>
            );
          })}
        </div>
      </ClayCard>

      <ClayCard className="md:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Calculation History
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="cursor-pointer text-xs font-extrabold text-[#7C5CFC] hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {history.length > 0 ? (
          <ul className="mt-4 space-y-2.5">
            {history.map((item, idx) => (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => setExpression(item.result)}
                  className="w-full cursor-pointer rounded-2xl bg-[#F8F6FF] p-3.5 text-left transition-colors hover:bg-[#EFEAFF] dark:bg-[#1B1735] dark:hover:bg-[#26204A]"
                >
                  <p className="truncate text-xs font-bold text-[#746E94] dark:text-[#A9A2CC]">
                    {item.expr}
                  </p>
                  <p className="mt-0.5 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    = {item.result}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-2xl bg-[#F8F6FF] p-4 text-sm font-semibold text-[#6F6B8A] dark:bg-[#1B1735] dark:text-[#A9A2CC]">
            Press <strong>=</strong> or <strong>Enter</strong> to record calculations in your session tape. You can also type directly into the expression field.
          </p>
        )}
      </ClayCard>
    </div>
  );
}
