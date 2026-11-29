"use client";

import { useState } from "react";
import { Utensils } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const MEALS = [
  { name: "Crispy Masala Dosa & Chutney", emoji: "🥞", tag: "veg", vibe: "Light & comforting" },
  { name: "Wood-Fired Margherita Pizza", emoji: "🍕", tag: "veg", vibe: "Crowd favorite" },
  { name: "Spiced Paneer Tikka Bowl", emoji: "🥗", tag: "veg", vibe: "High protein" },
  { name: "Creamy Garlic Butter Ramen", emoji: "🍜", tag: "all", vibe: "Warm noodle comfort" },
  { name: "Grilled Lemon Herb Chicken & Rice", emoji: "🍗", tag: "all", vibe: "Balanced fuel" },
  { name: "Street-Style Tacos & Salsa", emoji: "🌮", tag: "all", vibe: "Zesty & fun" },
  { name: "Avocado Sourdough Toast & Smoothie", emoji: "🥑", tag: "vegan", vibe: "Fresh brunch pick" },
  { name: "Chickpea Coconut Curry with Naan", emoji: "🍛", tag: "vegan", vibe: "Rich & aromatic" },
];

export default function WhatToEat() {
  const [diet, setDiet] = useState<"all" | "veg" | "vegan">("all");
  const [pickIdx, setPickIdx] = useState(0);
  const [rollKey, setRollKey] = useState(0);

  const pool =
    diet === "all"
      ? MEALS
      : diet === "veg"
        ? MEALS.filter((m) => m.tag === "veg" || m.tag === "vegan")
        : MEALS.filter((m) => m.tag === "vegan");

  const current = pool[pickIdx % pool.length];

  const rollMeal = () => {
    setRollKey((k) => k + 1);
    setPickIdx((prev) => (prev + 1 + Math.floor(Math.random() * 3)) % pool.length);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Dietary Preference
        </h2>
        <div className="flex flex-wrap gap-2">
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
                setPickIdx(0);
              }}
              className={`min-h-10 cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold ${
                diet === opt.id
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {opt.label}
            </button>
          ))}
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
