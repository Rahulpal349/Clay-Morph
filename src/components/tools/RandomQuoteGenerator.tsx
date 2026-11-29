"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const QUOTES = [
  { text: "Simplicity is about subtracting the obvious and adding the meaningful.", author: "John Maeda", topic: "Design" },
  { text: "Well begun is half done.", author: "Aristotle", topic: "Wisdom" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck", topic: "Craft" },
  { text: "Do small things with great care and consistency.", author: "ClayTools Daily", topic: "Growth" },
  { text: "A calm mind sees twice as many solutions.", author: "Proverb", topic: "Focus" },
  { text: "Curiosity turns tough bugs into interesting puzzles.", author: "Builder Note", topic: "Craft" },
];

export default function RandomQuoteGenerator() {
  const [idx, setIdx] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const roll = () => {
    setAnimKey((k) => k + 1);
    setIdx((p) => (p + 1 + Math.floor(Math.random() * 2)) % QUOTES.length);
  };

  const q = QUOTES[idx];

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-4 flex flex-col justify-between space-y-4">
        <div>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Daily Inspiration
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Curated quotes for creators, students, and everyday builders.
          </p>
        </div>
        <ClayButton onClick={roll} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Quote className="h-4 w-4" aria-hidden="true" />
            <span>New Quote</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-8">
        <ResultCard
          title={`Quote • ${q.topic}`}
          copyText={`"${q.text}" — ${q.author}`}
          primaryDisplay={
            <blockquote key={animKey} className="animate-tile-pop text-xl leading-relaxed font-black sm:text-2xl">
              &ldquo;{q.text}&rdquo;
            </blockquote>
          }
          subtitle={`— ${q.author}`}
        />
      </div>
    </div>
  );
}
