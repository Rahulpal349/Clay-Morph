"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

type RoastStyle = "indian" | "global" | "all";

const ROASTS: Array<{ text: string; style: "indian" | "global" }> = [
  {
    text: "har mahine ke 1st ko 6-month gym plan banata hai, aur 3rd ko Butter Naan se recovery karta hai.",
    style: "indian",
  },
  {
    text: "₹15 ke delivery fee ke liye 4 food apps compare karta hai, par dost ke card pe sabse mehnga dish order karta hai!",
    style: "indian",
  },
  {
    text: "Goa trip ka WhatsApp group sabse pehle banata hai, aur travel se ek din pehle 'yaar ghar pe pooja hai' bol deta hai.",
    style: "indian",
  },
  {
    text: "'Subah 5 baje uth ke padhai hogi' alarm lagake dopahar 12 baje 'Good Morning bhai' bhejta hai.",
    style: "indian",
  },
  {
    text: "Cricket match dekh ke aisi commentary deta hai jaise Kohli sir khud phone karke pitch report maangte hain.",
    style: "indian",
  },
  {
    text: "Chai ki tapri pe 3 ghante startup ideas discuss karta hai aur phir Google Pay pe ₹12 split bhejta hai!",
    style: "indian",
  },
  { text: "has 47 browser tabs open and insists they need every single one.", style: "global" },
  { text: "sets 6 alarms starting 45 minutes early, just to negotiate with every snooze.", style: "global" },
  { text: "says 'I am on my way!' while still looking for their left sock.", style: "global" },
  { text: "buys a brand-new notebook for extreme productivity, writes 'Day 1', and retires it.", style: "global" },
];

export default function RoastGenerator() {
  const [name, setName] = useState("");
  const [style, setStyle] = useState<RoastStyle>("indian");
  const { index: rawIdx, drawNext } = useShuffleDeck(ROASTS.length, "roast-gen");
  const [animKey, setAnimKey] = useState(0);

  const poolIndices = useMemo(
    () =>
      style === "all"
        ? ROASTS.map((_, i) => i)
        : ROASTS.map((r, i) => (r.style === style ? i : -1)).filter((i) => i !== -1),
    [style]
  );

  const activeIdx = poolIndices.includes(rawIdx)
    ? rawIdx
    : poolIndices[rawIdx % Math.max(1, poolIndices.length)] ?? 0;
  const subject = name.trim() || (style === "indian" ? "Tera dost" : "Your friend");
  const current = ROASTS[activeIdx] ?? ROASTS[0];
  const line = `${subject} ${current.text}`;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Lighthearted Tease
        </h2>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "indian", label: "🇮🇳 Desi Dost" },
              { id: "global", label: "🌍 English" },
              { id: "all", label: "✨ All" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setStyle(opt.id);
                setAnimKey((k) => k + 1);
                const nextPool =
                  opt.id === "all"
                    ? undefined
                    : ROASTS.map((x, i) => (x.style === opt.id ? i : -1)).filter((i) => i !== -1);
                drawNext(nextPool);
              }}
              className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                style === opt.id
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <InputField
          label="Friend's Name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Rohan, Rahul, Priya"
        />
        <ClayButton
          onClick={() => {
            drawNext(style === "all" ? undefined : poolIndices);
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
          badge={
            <span className="rounded-full bg-[#FFEDE0] px-3 py-1 text-xs font-extrabold text-[#C2410C] dark:bg-[#472B1C] dark:text-[#FDBA74]">
              {current.style === "indian" ? "🇮🇳 Desi Dost" : "🌍 Global"}
            </span>
          }
          primaryDisplay={
            <p key={animKey} className="animate-tile-pop text-xl leading-snug sm:text-2xl">
              🔥 {line}
            </p>
          }
          subtitle="Always clean, relatable, and friendly."
        />
      </div>
    </div>
  );
}
