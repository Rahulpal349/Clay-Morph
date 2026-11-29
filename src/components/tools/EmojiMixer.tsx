"use client";

import { useState } from "react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const BASE_EMOJIS = [
  { e: "🔥", label: "Blazing" },
  { e: "❄️", label: "Frost" },
  { e: "🌈", label: "Prism" },
  { e: "🚀", label: "Rocket" },
  { e: "🍕", label: "Pizza" },
  { e: "🐱", label: "Kitty" },
  { e: "🤖", label: "Cyber" },
  { e: "👑", label: "Royal" },
  { e: "⚡", label: "Volt" },
  { e: "🌸", label: "Blossom" },
];

export default function EmojiMixer() {
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(3);
  const [mixKey, setMixKey] = useState(0);

  const left = BASE_EMOJIS[leftIdx];
  const right = BASE_EMOJIS[rightIdx];

  const surprise = () => {
    setLeftIdx(Math.floor(Math.random() * BASE_EMOJIS.length));
    setRightIdx(Math.floor(Math.random() * BASE_EMOJIS.length));
    setMixKey((k) => k + 1);
  };

  const comboText = `${left.e}${right.e}`;
  const fusionName = `${left.label} ${right.label}`;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Pick Two Emojis to Fuse
        </h2>

        <div>
          <p className="mb-1.5 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            First Emoji ({left.e})
          </p>
          <div className="flex flex-wrap gap-2">
            {BASE_EMOJIS.map((item, i) => (
              <button
                key={item.e}
                type="button"
                onClick={() => {
                  setLeftIdx(i);
                  setMixKey((k) => k + 1);
                }}
                className={`h-11 w-11 cursor-pointer rounded-2xl text-xl transition-transform active:scale-90 ${
                  leftIdx === i ? "bg-[#6D4AF6] ring-2 ring-[#7C5CFC]/30" : "bg-[#F4F1FF] dark:bg-[#2A244D]"
                }`}
              >
                {item.e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Second Emoji ({right.e})
          </p>
          <div className="flex flex-wrap gap-2">
            {BASE_EMOJIS.map((item, i) => (
              <button
                key={item.e}
                type="button"
                onClick={() => {
                  setRightIdx(i);
                  setMixKey((k) => k + 1);
                }}
                className={`h-11 w-11 cursor-pointer rounded-2xl text-xl transition-transform active:scale-90 ${
                  rightIdx === i ? "bg-[#EC4899] ring-2 ring-[#EC4899]/30" : "bg-[#F4F1FF] dark:bg-[#2A244D]"
                }`}
              >
                {item.e}
              </button>
            ))}
          </div>
        </div>

        <ClayButton onClick={surprise} className="w-full" withArrow>
          Surprise Mix!
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Emoji Mashup"
          copyText={`${comboText} (${fusionName})`}
          primaryDisplay={
            <div key={mixKey} className="animate-tile-pop flex flex-col items-center gap-3 py-3">
              <div className="flex items-center gap-2 rounded-3xl bg-white/90 px-6 py-4 text-5xl shadow-md dark:bg-[#1B1735]">
                <span>{left.e}</span>
                <span className="text-xl font-black text-[#7C5CFC]">+</span>
                <span>{right.e}</span>
              </div>
              <span className="text-xl font-black text-[#5537DF] dark:text-[#C4B5FD]">
                {fusionName} Mode
              </span>
            </div>
          }
        />
      </div>
    </div>
  );
}
