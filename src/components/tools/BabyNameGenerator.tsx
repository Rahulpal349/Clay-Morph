"use client";

import { useState } from "react";
import { Baby } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const NAMES: Array<{ name: string; style: string; origin: string; meaning: string }> = [
  { name: "Aarav", style: "boy", origin: "Sanskrit", meaning: "Peaceful, musical wisdom" },
  { name: "Mira", style: "girl", origin: "Latin / Sanskrit", meaning: "Wonderful, luminous ocean" },
  { name: "Kai", style: "unisex", origin: "Hawaiian", meaning: "Ocean tide" },
  { name: "Liam", style: "boy", origin: "Irish", meaning: "Resolute guardian" },
  { name: "Aria", style: "girl", origin: "Italian", meaning: "Solo melody" },
  { name: "Rowan", style: "unisex", origin: "Celtic", meaning: "Little red rowan tree" },
  { name: "Vihaan", style: "boy", origin: "Sanskrit", meaning: "First rays of dawn" },
  { name: "Elena", style: "girl", origin: "Greek", meaning: "Bright shining light" },
  { name: "Nova", style: "unisex", origin: "Latin", meaning: "Bright new star" },
  { name: "Reyansh", style: "boy", origin: "Sanskrit", meaning: "Beam of sunlight" },
  { name: "Ananya", style: "girl", origin: "Sanskrit", meaning: "Incomparable & unique" },
  { name: "Sage", style: "unisex", origin: "Latin", meaning: "Wise & grounded" },
];

export default function BabyNameGenerator() {
  const [style, setStyle] = useState<"all" | "boy" | "girl" | "unisex">("all");
  const [idx, setIdx] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const pool = style === "all" ? NAMES : NAMES.filter((n) => n.style === style);
  const current = pool[idx % pool.length];

  const roll = () => {
    setAnimKey((k) => k + 1);
    setIdx((p) => (p + 1 + Math.floor(Math.random() * 2)) % pool.length);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Name Style
        </h2>
        <div className="flex flex-wrap gap-2">
          {(["all", "boy", "girl", "unisex"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setStyle(s);
                setIdx(0);
              }}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold capitalize ${
                style === s
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <ClayButton onClick={roll} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Baby className="h-4 w-4" aria-hidden="true" />
            <span>Generate Baby Name</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Name Suggestion"
          copyText={`${current.name} (${current.origin}) — ${current.meaning}`}
          badge={
            <span className="rounded-full bg-[#FFE8F0] px-3 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
              {current.origin}
            </span>
          }
          primaryDisplay={
            <span key={animKey} className="animate-tile-pop inline-block text-3xl font-black sm:text-4xl">
              {current.name}
            </span>
          }
          subtitle={`Meaning: ${current.meaning}`}
        />
      </div>
    </div>
  );
}
