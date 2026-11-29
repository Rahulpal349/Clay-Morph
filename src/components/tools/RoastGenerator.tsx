"use client";

import { useState } from "react";
import { Flame } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

const ROASTS = [
  "has 47 browser tabs open and insists they need every single one.",
  "sets 6 alarms starting 45 minutes early, just to negotiate with every snooze.",
  "says 'I am on my way!' while still looking for their left sock.",
  "orders food delivery and stares out the window like they are in a music video.",
  "buys a brand-new notebook for extreme productivity, writes 'Day 1', and retires it.",
  "types 'hahaha' with the straightest poker face on planet Earth.",
];

export default function RoastGenerator() {
  const [name, setName] = useState("");
  const { index: idx, drawNext } = useShuffleDeck(ROASTS.length, "roast-gen");
  const [animKey, setAnimKey] = useState(0);

  const subject = name.trim() || "Your friend";
  const line = `${subject} ${ROASTS[idx] ?? ROASTS[0]}`;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Lighthearted Tease
        </h2>
        <InputField
          label="Friend's Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Alex"
        />
        <ClayButton
          onClick={() => {
            drawNext();
            setAnimKey((k) => k + 1);
          }}
          className="w-full"
          withArrow
        >
          <span className="inline-flex items-center gap-2">
            <Flame className="h-4 w-4" aria-hidden="true" />
            <span>Roll Friendly Roast</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Playful Roast"
          copyText={line}
          primaryDisplay={
            <p key={animKey} className="animate-tile-pop text-xl leading-snug sm:text-2xl">
              🔥 {line}
            </p>
          }
          subtitle="Always clean, silly, and good-natured."
        />
      </div>
    </div>
  );
}
