"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

const PREFIXES = {
  desi: ["Chotu", "Royal", "Bawaal", "Pataka", "Raja", "Sherni"],
  cool: ["Nova", "Aero", "Pixel", "Zen", "Velo", "Echo"],
  cute: ["Mochi", "Honey", "Puff", "Sunny", "Pip", "Clover"],
  gamer: ["Shadow", "Turbo", "Hyper", "Blitz", "Cobalt", "Apex"],
};

const DESI_SUFFIXES = ["Bhai", "Ji", "Boss", "OP", "King", "Rocky"];
const GLOBAL_SUFFIXES = ["Spark", "Wave", "ix", "ly", "Byte", "oo"];

export default function NicknameGenerator() {
  const [baseName, setBaseName] = useState("");
  const [vibe, setVibe] = useState<"desi" | "cool" | "cute" | "gamer">("desi");
  const [rollKey, setRollKey] = useState(0);

  const clean = (baseName.trim() || "Rahul").replace(/\s+/g, "");
  const short = clean.slice(0, 4);

  const suffixes = vibe === "desi" ? DESI_SUFFIXES : GLOBAL_SUFFIXES;
  const list = PREFIXES[vibe].map((pre, i) => {
    const suf = suffixes[(i + rollKey) % suffixes.length];
    return i % 2 === 0 ? `${pre}${short}` : `${clean}${suf}`;
  });

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Nickname Style
        </h2>
        <InputField
          label="Base Name (optional)"
          value={baseName}
          onChange={(e) => setBaseName(e.target.value)}
          placeholder="e.g. Rahul, Priya, Rohan"
          leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
        />
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "desi", label: "🇮🇳 Desi" },
              { id: "cool", label: "Cool" },
              { id: "cute", label: "Cute" },
              { id: "gamer", label: "Gamer" },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setVibe(v.id)}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                vibe === v.id
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <ClayButton onClick={() => setRollKey((k) => k + 1)} className="w-full" withArrow>
          Generate Nicknames
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Suggested Nicknames
        </h2>
        <div key={rollKey} className="grid gap-2.5 sm:grid-cols-2">
          {list.map((nick, i) => (
            <div
              key={nick}
              style={{ animationDelay: `${i * 40}ms` }}
              className="animate-tile-pop flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] px-3.5 py-2.5 dark:bg-[#1B1735]"
            >
              <span className="truncate text-sm font-black text-[#1E1B3A] dark:text-white">
                {nick}
              </span>
              <CopyButton text={nick} label="Copy" />
            </div>
          ))}
        </div>
      </ClayCard>
    </div>
  );
}
