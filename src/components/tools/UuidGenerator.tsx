"use client";

import { useState } from "react";
import { Fingerprint, RefreshCw } from "lucide-react";
import { generateUuidV4List } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

export default function UuidGenerator() {
  const [count, setCount] = useState("5");
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [uuids, setUuids] = useState<string[]>([]);

  const regenerate = (
    nextCount = Number(count) || 1,
    nextUpper = uppercase,
    nextHyphens = hyphens
  ) => {
    setUuids(
      generateUuidV4List(nextCount, {
        uppercase: nextUpper,
        hyphens: nextHyphens,
      })
    );
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-4 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          UUID v4 Options
        </h2>

        <InputField
          label="Quantity (1–50)"
          type="text"
          inputMode="numeric"
          value={count}
          onChange={(e) => setCount(e.target.value.replace(/\D/g, ""))}
          leftIcon={<Fingerprint className="h-4 w-4" aria-hidden="true" />}
        />

        <div className="space-y-2 text-xs font-extrabold text-[#4F4A6D] dark:text-[#C5BFE3]">
          <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]">
            <span>Uppercase letters</span>
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => {
                setUppercase(e.target.checked);
                regenerate(Number(count) || 1, e.target.checked, hyphens);
              }}
              className="h-4 w-4 accent-[#7C5CFC]"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]">
            <span>Include hyphens (-)</span>
            <input
              type="checkbox"
              checked={hyphens}
              onChange={(e) => {
                setHyphens(e.target.checked);
                regenerate(Number(count) || 1, uppercase, e.target.checked);
              }}
              className="h-4 w-4 accent-[#7C5CFC]"
            />
          </label>
        </div>

        <ClayButton onClick={() => regenerate()} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Generate UUIDs</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Generated UUID v4 ({uuids.length})
          </h2>
          <CopyButton text={uuids.join("\n")} label="Copy All" />
        </div>

        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {uuids.length > 0 ? (
            uuids.map((id, idx) => (
              <div
                key={`${id}-${idx}`}
                className="flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] px-4 py-2.5 dark:bg-[#1B1735]"
              >
                <code className="truncate font-mono text-xs font-bold text-[#1E1B3A] sm:text-sm dark:text-white">
                  {id}
                </code>
                <CopyButton text={id} label="Copy" />
              </div>
            ))
          ) : (
            <p className="rounded-2xl bg-[#F8F6FF] p-5 text-center text-sm font-bold text-[#6F6B8A] dark:bg-[#1B1735] dark:text-[#A9A2CC]">
              Click <strong>Generate UUIDs</strong> to create random RFC 4122 v4 identifiers.
            </p>
          )}
        </div>
      </ClayCard>
    </div>
  );
}
