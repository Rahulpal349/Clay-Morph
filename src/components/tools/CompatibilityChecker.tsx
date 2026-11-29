"use client";

import { useMemo, useState } from "react";
import { HeartHandshake } from "lucide-react";
import { ZODIAC_SIGNS, calculateCompatibility } from "@/lib/fun/personality";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function CompatibilityChecker() {
  const [mode, setMode] = useState<"names" | "zodiac">("names");
  const [firstName, setFirstName] = useState("");
  const [secondName, setSecondName] = useState("");
  const [firstSign, setFirstSign] = useState("leo");
  const [secondSign, setSecondSign] = useState("libra");

  const valid =
    mode === "zodiac" || (firstName.trim().length > 0 && secondName.trim().length > 0);

  const res = useMemo(() => {
    if (!valid) return null;
    return mode === "names"
      ? calculateCompatibility(firstName, secondName, "names")
      : calculateCompatibility(firstSign, secondSign, "zodiac");
  }, [valid, mode, firstName, secondName, firstSign, secondSign]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Match Mode
          </h2>
          <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
            {(["names", "zodiac"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold capitalize ${
                  mode === m
                    ? "bg-[#6D4AF6] text-white"
                    : "text-[#4F4A6D] dark:text-[#C5BFE3]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {mode === "names" ? (
          <>
            <InputField
              label="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First person..."
              leftIcon={<HeartHandshake className="h-4 w-4" aria-hidden="true" />}
            />
            <InputField
              label="Second Name"
              value={secondName}
              onChange={(e) => setSecondName(e.target.value)}
              placeholder="Second person..."
            />
          </>
        ) : (
          <>
            <UnitSelect
              label="First Zodiac Sign"
              value={firstSign}
              options={ZODIAC_SIGNS.map((z) => ({ value: z.id, label: `${z.symbol} ${z.name}` }))}
              onChange={(e) => setFirstSign(e.target.value)}
            />
            <UnitSelect
              label="Second Zodiac Sign"
              value={secondSign}
              options={ZODIAC_SIGNS.map((z) => ({ value: z.id, label: `${z.symbol} ${z.name}` }))}
              onChange={(e) => setSecondSign(e.target.value)}
            />
          </>
        )}
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Compatibility Match"
          hasError={!res}
          emptyMessage="Enter both names or pick zodiac signs to reveal your match score."
          copyText={res ? `${res.score}% — ${res.tier}` : ""}
          onReset={() => {
            setFirstName("");
            setSecondName("");
          }}
          badge={
            res && (
              <span className="rounded-full bg-[#FFE8F0] px-3 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
                {res.tier}
              </span>
            )
          }
          primaryDisplay={
            res ? (
              <span className="tabular-nums">
                <AnimatedNumber value={res.score} formatter={(v) => `${Math.round(v)}%`} />
              </span>
            ) : (
              "—"
            )
          }
        >
          {res && (
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Chemistry", val: res.chemistry },
                { label: "Communication", val: res.communication },
                { label: "Humor", val: res.humor },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl bg-[#F8F6FF] p-3 text-center dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                    {m.label}
                  </p>
                  <p className="mt-1 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {m.val}%
                  </p>
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
