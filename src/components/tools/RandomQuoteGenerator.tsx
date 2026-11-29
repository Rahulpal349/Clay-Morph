"use client";

import { useMemo, useState } from "react";
import { Quote } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

type QuoteStyle = "all" | "indian" | "global";

const QUOTES: Array<{
  text: string;
  author: string;
  topic: string;
  origin: "indian" | "global";
}> = [
  { text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.", author: "Dr. A.P.J. Abdul Kalam", topic: "Vision", origin: "indian" },
  { text: "Arise, awake, and stop not until the goal is reached.", author: "Swami Vivekananda", topic: "Determination", origin: "indian" },
  { text: "You can't cross the sea merely by standing and staring at the water.", author: "Rabindranath Tagore", topic: "Action", origin: "indian" },
  { text: "Take the stones people throw at you, and use them to build a monument.", author: "Ratan Tata", topic: "Resilience", origin: "indian" },
  { text: "Kal kare so aaj kar, aaj kare so ab — do tomorrow's good work today, and today's right now.", author: "Sant Kabir Das", topic: "Wisdom", origin: "indian" },
  { text: "A person should not be too honest initially; straight trees are cut first, yet roots stay steady.", author: "Chanakya Niti", topic: "Strategy", origin: "indian" },
  { text: "Where the mind is without fear and the head is held high, there clarity lives.", author: "Rabindranath Tagore", topic: "Freedom", origin: "indian" },
  { text: "Mehnat itni khamoshi se karo ki tumhari kaamyabi shor macha de.", author: "Desi Hustle Proverb", topic: "Focus", origin: "indian" },
  { text: "Simplicity is about subtracting the obvious and adding the meaningful.", author: "John Maeda", topic: "Design", origin: "global" },
  { text: "Well begun is half done.", author: "Aristotle", topic: "Wisdom", origin: "global" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck", topic: "Craft", origin: "global" },
  { text: "First solve the problem. Then, write the code.", author: "John Johnson", topic: "Craft", origin: "global" },
];

export default function RandomQuoteGenerator() {
  const [styleFilter, setStyleFilter] = useState<QuoteStyle>("indian");
  const { index: rawIdx, drawNext } = useShuffleDeck(QUOTES.length, "random-quote");
  const [animKey, setAnimKey] = useState(0);

  const poolIndices = useMemo(
    () =>
      styleFilter === "all"
        ? QUOTES.map((_, i) => i)
        : QUOTES.map((q, i) => (q.origin === styleFilter ? i : -1)).filter((i) => i !== -1),
    [styleFilter]
  );

  const activeIdx = poolIndices.includes(rawIdx)
    ? rawIdx
    : poolIndices[rawIdx % Math.max(1, poolIndices.length)] ?? 0;
  const q = QUOTES[activeIdx] ?? QUOTES[0];

  const roll = () => {
    setAnimKey((k) => k + 1);
    drawNext(styleFilter === "all" ? undefined : poolIndices);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-4 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Quote Vibe
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "indian", label: "🇮🇳 Indian Thinkers" },
                { id: "global", label: "🌍 Global" },
                { id: "all", label: "✨ All" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setStyleFilter(opt.id);
                  setAnimKey((k) => k + 1);
                  const nextPool =
                    opt.id === "all"
                      ? undefined
                      : QUOTES.map((x, i) => (x.origin === opt.id ? i : -1)).filter((i) => i !== -1);
                  drawNext(nextPool);
                }}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  styleFilter === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Inspiring lines from Kalam, Vivekananda, Tagore, Ratan Tata, Kabir Das &amp; world thinkers.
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
          badge={
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {q.origin === "indian" ? "🇮🇳 Indian Style" : "🌍 Global"}
            </span>
          }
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
