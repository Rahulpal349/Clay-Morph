"use client";

import { useState } from "react";
import { KeyRound, RefreshCw } from "lucide-react";
import { generatePassword } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);

  const [result, setResult] = useState<ReturnType<typeof generatePassword>>({
    ok: true,
    password: "Clay#72kP!m9Qz4R",
    entropyBits: 105,
    strengthLabel: "Very Strong",
  });

  const regenerate = (
    overrides?: Partial<{
      length: number;
      uppercase: boolean;
      lowercase: boolean;
      numbers: boolean;
      symbols: boolean;
      excludeAmbiguous: boolean;
    }>
  ) => {
    const next = {
      length: overrides?.length ?? length,
      uppercase: overrides?.uppercase ?? uppercase,
      lowercase: overrides?.lowercase ?? lowercase,
      numbers: overrides?.numbers ?? numbers,
      symbols: overrides?.symbols ?? symbols,
      excludeAmbiguous: overrides?.excludeAmbiguous ?? excludeAmbiguous,
    };
    setResult(generatePassword(next));
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Password Options
          </h2>
          <span className="rounded-full bg-[#F4E8FF] px-3 py-1 text-xs font-extrabold text-[#7E22CE] dark:bg-[#3A2252] dark:text-[#D8B4FE]">
            {length} chars
          </span>
        </div>

        <div>
          <label htmlFor="pw-len" className="text-xs font-extrabold text-[#6F6B8A] dark:text-[#A9A2CC]">
            Length: {length}
          </label>
          <input
            id="pw-len"
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => {
              const nextLen = Number(e.target.value);
              setLength(nextLen);
              regenerate({ length: nextLen });
            }}
            className="mt-2 w-full cursor-pointer accent-[#7C5CFC]"
          />
        </div>

        <div className="space-y-2 text-xs font-extrabold text-[#4F4A6D] dark:text-[#C5BFE3]">
          {[
            {
              label: "Uppercase (A–Z)",
              val: uppercase,
              onToggle: (v: boolean) => {
                setUppercase(v);
                regenerate({ uppercase: v });
              },
            },
            {
              label: "Lowercase (a–z)",
              val: lowercase,
              onToggle: (v: boolean) => {
                setLowercase(v);
                regenerate({ lowercase: v });
              },
            },
            {
              label: "Numbers (0–9)",
              val: numbers,
              onToggle: (v: boolean) => {
                setNumbers(v);
                regenerate({ numbers: v });
              },
            },
            {
              label: "Symbols (!@#$…)",
              val: symbols,
              onToggle: (v: boolean) => {
                setSymbols(v);
                regenerate({ symbols: v });
              },
            },
            {
              label: "Exclude ambiguous (I, l, 1, O, 0)",
              val: excludeAmbiguous,
              onToggle: (v: boolean) => {
                setExcludeAmbiguous(v);
                regenerate({ excludeAmbiguous: v });
              },
            },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => item.onToggle(e.target.checked)}
                className="h-4 w-4 accent-[#7C5CFC]"
              />
            </label>
          ))}
        </div>

        <ClayButton onClick={() => regenerate()} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Generate Password</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Generated Password"
          hasError={!result.ok}
          emptyMessage={!result.ok ? result.error : ""}
          copyText={result.ok ? result.password : ""}
          onReset={() => {
            setLength(16);
            setUppercase(true);
            setLowercase(true);
            setNumbers(true);
            setSymbols(true);
            setExcludeAmbiguous(false);
            regenerate({
              length: 16,
              uppercase: true,
              lowercase: true,
              numbers: true,
              symbols: true,
              excludeAmbiguous: false,
            });
          }}
          badge={
            result.ok && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${
                  result.strengthLabel === "Very Strong" || result.strengthLabel === "Strong"
                    ? "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]"
                    : "bg-[#FFF5D6] text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]"
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                {result.strengthLabel} ({result.entropyBits} bits)
              </span>
            )
          }
          primaryDisplay={
            result.ok ? (
              <span suppressHydrationWarning className="font-mono text-xl break-all sm:text-2xl">
                {result.password}
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            result.ok && (
              <span>
                Generated locally using Web Crypto (`crypto.getRandomValues`).
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
