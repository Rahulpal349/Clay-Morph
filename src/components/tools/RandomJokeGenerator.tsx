"use client";

import { useMemo, useState } from "react";
import { Laugh } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

type JokeVibe = "indian" | "global" | "all";

const JOKES: Array<{ setup: string; punchline: string; vibe: "indian" | "global" }> = [
  {
    setup: "What moves faster than the speed of light in an Indian home?",
    punchline: "Papa turning off the AC within 0.2 seconds after you finally fall asleep!",
    vibe: "indian",
  },
  {
    setup: "Mummy: 'Sharma ji ke bete ke 99% aaye hain!'",
    punchline: "Me: 'Mummy unki answer sheet mein bhi toh 2 extra sheets mera pen maang ke bhari thi!'",
    vibe: "indian",
  },
  {
    setup: "Why did the Samosa go to therapy?",
    punchline: "Because it was stuffed inside, fried from outside, and surrounded by spicy chutney!",
    vibe: "indian",
  },
  {
    setup: "How do four friends settle a ₹427 dinner bill in Bengaluru?",
    punchline: "Zero cash — three UPI QR codes, two Cashback coupons, and one 'bhai tu kal splitwise daal dena'!",
    vibe: "indian",
  },
  {
    setup: "Indian Traffic Rule #1: Why honk 0.001 seconds after the signal turns green?",
    punchline: "Because obviously the car ahead forgot how accelerating works without motivational audio!",
    vibe: "indian",
  },
  {
    setup: "Guest leaving Indian house after dinner: 'Chalta hoon ab late ho raha hai!'",
    punchline: "Actual departure time: still standing near the door discussing relatives for 45 minutes!",
    vibe: "indian",
  },
  { setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs!", vibe: "global" },
  { setup: "Why did the math book look so sad?", punchline: "Because it had too many problems.", vibe: "global" },
  { setup: "What do you call a fake noodle?", punchline: "An Impasta!", vibe: "global" },
  { setup: "Why did Java developers wear glasses?", punchline: "Because they don't C#!", vibe: "global" },
];

export default function RandomJokeGenerator() {
  const [vibe, setVibe] = useState<JokeVibe>("indian");
  const { index: rawIdx, drawNext } = useShuffleDeck(JOKES.length, "random-joke");
  const [showPunchline, setShowPunchline] = useState(false);

  const poolIndices = useMemo(
    () =>
      vibe === "all"
        ? JOKES.map((_, i) => i)
        : JOKES.map((j, i) => (j.vibe === vibe ? i : -1)).filter((i) => i !== -1),
    [vibe]
  );

  const activeIdx = poolIndices.includes(rawIdx)
    ? rawIdx
    : poolIndices[rawIdx % Math.max(1, poolIndices.length)] ?? 0;
  const joke = JOKES[activeIdx] ?? JOKES[0];

  const nextJoke = () => {
    drawNext(vibe === "all" ? undefined : poolIndices);
    setShowPunchline(false);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Comedy Style
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "indian", label: "🇮🇳 Desi / Hinglish" },
                { id: "global", label: "🌍 Classic Tech & Dad" },
                { id: "all", label: "✨ All" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setVibe(opt.id);
                  setShowPunchline(false);
                  const nextPool =
                    opt.id === "all"
                      ? undefined
                      : JOKES.map((x, i) => (x.vibe === opt.id ? i : -1)).filter((i) => i !== -1);
                  drawNext(nextPool);
                }}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  vibe === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-2.5">
          {!showPunchline && (
            <ClayButton onClick={() => setShowPunchline(true)} withArrow>
              Reveal Punchline 😄
            </ClayButton>
          )}
          <ClayButton
            variant={showPunchline ? "primary" : "secondary"}
            onClick={nextJoke}
            withArrow
          >
            <span className="inline-flex items-center gap-2">
              <Laugh className="h-4 w-4" aria-hidden="true" />
              <span>Next Joke</span>
            </span>
          </ClayButton>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Setup & Punchline"
          copyText={`${joke.setup} ${joke.punchline}`}
          badge={
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {joke.vibe === "indian" ? "🇮🇳 Desi Humor" : "🌍 Classic"}
            </span>
          }
          primaryDisplay={
            <p key={activeIdx} className="animate-clay-reveal text-xl leading-snug sm:text-2xl">
              {joke.setup}
            </p>
          }
          subtitle={
            showPunchline ? (
              <span className="animate-tile-pop inline-block font-black text-[#593CE0] dark:text-[#C4B5FD]">
                → {joke.punchline}
              </span>
            ) : (
              "Click Reveal Punchline to see the answer!"
            )
          }
        />
      </div>
    </div>
  );
}
