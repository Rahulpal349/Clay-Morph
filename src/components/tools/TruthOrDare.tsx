"use client";

import { useState } from "react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const TRUTHS = [
  "Kaunsi Bollywood movie dialogue tumhara permanent group-chat joke hai?",
  "Ek cheez jo mummy se chhupa ke online order ki ho aur abhi bhi yaad ho?",
  "Agar ek weekend trip bina kisi cancel ke final ho, Goa ya Manali?",
  "What is one tiny habit you secretly take pride in?",
  "Which song do you replay 10 times when nobody is around?",
  "What was the funniest misunderstanding you've ever been part of?",
];

const DARES = [
  "Speak in dramatic Bollywood villain style for your next 2 sentences!",
  "Hum the first 10 seconds of your favorite Hindi/retro anthem right now!",
  "Speak in an enthusiastic cricket-commentator voice for 15 seconds!",
  "Balance on one foot for 15 seconds without smiling.",
  "Compliment the person sitting closest to you in dramatic filmi shayari mode.",
  "Send a completely random Chai emoji ☕ to your best friend's chat right now.",
];

export default function TruthOrDare() {
  const [kind, setKind] = useState<"truth" | "dare" | null>(null);
  const [prompt, setPrompt] = useState("");
  const [animKey, setAnimKey] = useState(0);
  const truthDeck = useShuffleDeck(TRUTHS.length, "tod-truth");
  const dareDeck = useShuffleDeck(DARES.length, "tod-dare");

  const pick = (mode: "truth" | "dare") => {
    const nextIdx = mode === "truth" ? truthDeck.drawNext() : dareDeck.drawNext();
    const item = (mode === "truth" ? TRUTHS : DARES)[nextIdx];
    setKind(mode);
    setPrompt(item);
    setAnimKey((k) => k + 1);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Pick Your Challenge
        </h2>
        <div className="grid gap-3">
          <ClayButton onClick={() => pick("truth")} className="w-full" withArrow>
            💬 Reveal a Truth
          </ClayButton>
          <ClayButton onClick={() => pick("dare")} variant="secondary" className="w-full" withArrow>
            ⚡ Reveal a Dare
          </ClayButton>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={kind ? `${kind.toUpperCase()} PROMPT` : "Prompt"}
          hasError={!kind}
          emptyMessage="Choose Truth or Dare to draw a clean, fun prompt!"
          copyText={prompt}
          onReset={() => {
            setKind(null);
            setPrompt("");
          }}
          badge={
            kind && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase ${
                  kind === "truth"
                    ? "bg-[#E5F3FF] text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]"
                    : "bg-[#FFEDE0] text-[#C2410C] dark:bg-[#472B1C] dark:text-[#FDBA74]"
                }`}
              >
                {kind}
              </span>
            )
          }
          primaryDisplay={
            <p key={animKey} className="animate-tile-pop text-xl leading-snug sm:text-2xl">
              {prompt}
            </p>
          }
        />
      </div>
    </div>
  );
}
