"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const POWERS = [
  { emoji: "⏳", name: "Micro-Time Rewind", desc: "Rewind the last 30 seconds once every hour — never drop coffee or miss a witty comeback again.", perk: "Perfect timing", quirk: "Always craves mint tea afterward" },
  { emoji: "⚡", name: "Instant Skill Download", desc: "Absorb the basics of any instrument, craft, or language for 24 hours simply by touching a textbook.", perk: "Limitless curiosity", quirk: "Hum-songs in new accents" },
  { emoji: "🌌", name: "Zero-Gravity Glide", desc: "Step effortlessly two inches above puddles, stairs, and rush-hour sidewalks.", perk: "Zero sore feet", quirk: "Shoelaces always float" },
  { emoji: "🌿", name: "Botanical Whisperer", desc: "Revive any drooping houseplant with a snap and speed-grow fresh strawberries overnight.", perk: "Infinite avocados", quirk: "Sunflowers follow you around" },
  { emoji: "🧠", name: "Photographic Playback", desc: "Recall every book page, map, and name with crystal-clear search-bar precision.", perk: "Zero lost keys", quirk: "Remembers random pizza orders from 2018" },
  { emoji: "🔮", name: "Traffic Light Sympathy", desc: "Green lights mysteriously turn on the exact second your sneakers or bumper arrive.", perk: "Always on time", quirk: "Elevators open before you press" },
];

export default function SuperpowerGenerator() {
  const [idx, setIdx] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  const reroll = () => {
    setPulseKey((k) => k + 1);
    setIdx((prev) => {
      let next = Math.floor(Math.random() * POWERS.length);
      if (next === prev) next = (prev + 1) % POWERS.length;
      return next;
    });
  };

  const p = POWERS[idx];

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-5">
        <div>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Discover Your Ability
          </h2>
          <p className="mt-1.5 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Press generate to roll a unique everyday superpower complete with bonus perk and comical side-effect.
          </p>
        </div>
        <ClayButton onClick={reroll} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4" aria-hidden="true" />
            <span>Roll Superpower</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Assigned Ability"
          copyText={`${p.name}: ${p.desc}`}
          primaryDisplay={
            <div key={pulseKey} className="animate-tile-pop flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">{p.emoji}</span>
              <span className="text-2xl font-black sm:text-3xl">{p.name}</span>
            </div>
          }
          subtitle={p.desc}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#E4F8EC] p-3.5 dark:bg-[#1D3E2E]">
              <p className="text-[11px] font-extrabold text-[#15803D] uppercase dark:text-[#86EFAC]">
                Everyday Bonus
              </p>
              <p className="mt-1 text-sm font-black text-[#1E1B3A] dark:text-white">{p.perk}</p>
            </div>
            <div className="rounded-2xl bg-[#FFF3DC] p-3.5 dark:bg-[#443118]">
              <p className="text-[11px] font-extrabold text-[#B45309] uppercase dark:text-[#FDE047]">
                Funny Quirk
              </p>
              <p className="mt-1 text-sm font-black text-[#1E1B3A] dark:text-white">{p.quirk}</p>
            </div>
          </div>
        </ResultCard>
      </div>
    </div>
  );
}
