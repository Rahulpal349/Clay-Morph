"use client";

import { useMemo, useState } from "react";
import { Utensils } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const MEALS: Array<{
  name: string;
  emoji: string;
  tag: "veg" | "vegan" | "all";
  cuisine: "indian" | "global";
  vibe: string;
}> = [
  { name: "Crispy Masala Dosa & Coconut Chutney", emoji: "🥞", tag: "veg", cuisine: "indian", vibe: "Crispy & South Indian classic" },
  { name: "Spiced Paneer Tikka & Dal Makhani", emoji: "🍛", tag: "veg", cuisine: "indian", vibe: "Rich North Indian comfort" },
  { name: "Street-Style Mumbai Pav Bhaji", emoji: "🥘", tag: "veg", cuisine: "indian", vibe: "Buttery & tangy evening fuel" },
  { name: "Rajma Chawal with Boondi Raita", emoji: "🍚", tag: "veg", cuisine: "indian", vibe: "Pure Sunday homemade comfort" },
  { name: "Pani Puri / Golgappe Chaat", emoji: "🫓", tag: "vegan", cuisine: "indian", vibe: "Spicy, tangy & unstoppable" },
  { name: "Chole Bhature with Pickle", emoji: "🍲", tag: "veg", cuisine: "indian", vibe: "Weekend cheat-meal icon" },
  { name: "Aloo Paratha with Dahi & Pickle", emoji: "🫓", tag: "veg", cuisine: "indian", vibe: "Breakfast of champions" },
  { name: "Hyderabadi Dum Biryani & Mirchi Ka Salan", emoji: "🍗", tag: "all", cuisine: "indian", vibe: "Fragrant royal feast" },
  { name: "Wood-Fired Margherita Pizza", emoji: "🍕", tag: "veg", cuisine: "global", vibe: "Crowd favorite" },
  { name: "Creamy Garlic Butter Ramen", emoji: "🍜", tag: "all", cuisine: "global", vibe: "Warm noodle comfort" },
  { name: "Street-Style Tacos & Salsa", emoji: "🌮", tag: "all", cuisine: "global", vibe: "Zesty & fun" },
  { name: "Avocado Sourdough Toast & Smoothie", emoji: "🥑", tag: "vegan", cuisine: "global", vibe: "Fresh brunch pick" },
];

export default function WhatToEat() {
  const [diet, setDiet] = useState<"all" | "veg" | "vegan">("all");
  const [cuisine, setCuisine] = useState<"indian" | "global" | "all">("indian");
  const { index: rawIdx, drawNext } = useShuffleDeck(MEALS.length, "what-to-eat");
  const [rollKey, setRollKey] = useState(0);

  const getFilteredIndices = (
    nextDiet: "all" | "veg" | "vegan",
    nextCuisine: "indian" | "global" | "all"
  ) => {
    const out: number[] = [];
    MEALS.forEach((m, i) => {
      const okDiet =
        nextDiet === "all" ||
        (nextDiet === "veg" && (m.tag === "veg" || m.tag === "vegan")) ||
        (nextDiet === "vegan" && m.tag === "vegan");
      const okCuisine = nextCuisine === "all" || m.cuisine === nextCuisine;
      if (okDiet && okCuisine) out.push(i);
    });
    return out.length > 0 ? out : MEALS.map((_, i) => i);
  };

  const poolIndices = useMemo(
    () => getFilteredIndices(diet, cuisine),
    [diet, cuisine]
  );

  const activeIdx = poolIndices.includes(rawIdx)
    ? rawIdx
    : poolIndices[rawIdx % Math.max(1, poolIndices.length)] ?? 0;
  const current = MEALS[activeIdx] ?? MEALS[0];

  const rollMeal = () => {
    setRollKey((k) => k + 1);
    drawNext(poolIndices);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Food Preferences
        </h2>

        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Cuisine Style
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "indian", label: "🇮🇳 Indian / Desi" },
                { id: "global", label: "🌍 Global" },
                { id: "all", label: "✨ All" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setCuisine(opt.id);
                  setRollKey((k) => k + 1);
                  drawNext(getFilteredIndices(diet, opt.id));
                }}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  cuisine === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Diet
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", label: "Everything" },
                { id: "veg", label: "Vegetarian" },
                { id: "vegan", label: "Vegan" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDiet(opt.id);
                  setRollKey((k) => k + 1);
                  drawNext(getFilteredIndices(opt.id, cuisine));
                }}
                className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                  diet === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <ClayButton onClick={rollMeal} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Utensils className="h-4 w-4" aria-hidden="true" />
            <span>Pick My Meal!</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Today's Food Recommendation"
          copyText={current.name}
          badge={
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {current.cuisine === "indian" ? "🇮🇳 Desi Cravings" : "🌍 Global"}
            </span>
          }
          primaryDisplay={
            <div key={rollKey} className="animate-tile-pop flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">{current.emoji}</span>
              <span className="text-2xl font-black sm:text-3xl">{current.name}</span>
            </div>
          }
          subtitle={`Vibe: ${current.vibe}`}
        />
      </div>
    </div>
  );
}
