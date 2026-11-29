"use client";

import { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

type LineVibe = "indian" | "global" | "all";

const LINES: Array<{ line: string; tag: string; vibe: "indian" | "global" }> = [
  { line: "Kya aap evening Adrak Masala Chai ho? Kyunki din bhar ki saari thakaan aapko dekh ke gayab ho jaati hai.", tag: "🇮🇳 Chai Vibes", vibe: "indian" },
  { line: "Kya aapka naam Wi-Fi hai? Kyunki aapke paas aate hi dil ka signal seedha 5G ho jaata hai!", tag: "🇮🇳 Hinglish", vibe: "indian" },
  { line: "Aap golgappe ke teekhe-meethe paani jaisi ho — ek baar mil jaaye toh baaki sab feeka lagta hai.", tag: "🇮🇳 Foodie", vibe: "indian" },
  { line: "Mere paas bangla ho ya na ho, par aapki muskurahat kisi Rajmahal se kam nahi!", tag: "🇮🇳 Filmy", vibe: "indian" },
  { line: "Aap Diwali ki Kaju Katli ho — sabse special aur sabse zyada yaad aane wali.", tag: "🇮🇳 Sweet", vibe: "indian" },
  { line: "Lagta hai humari kundali CSS Grid mein match hui thi, kyunki saath mein alignment ekdum perfect hai!", tag: "🇮🇳 Dev Desi", vibe: "indian" },
  { line: "Are you Wi-Fi? Because I feel a really strong connection right here.", tag: "Techy", vibe: "global" },
  { line: "If you were a triangle, you'd definitely be acute one.", tag: "Nerdy", vibe: "global" },
  { line: "Are you a charger? Because without you I'd be at 1%.", tag: "Sweet", vibe: "global" },
  { line: "Are you made of copper and tellurium? Because you're Cu-Te.", tag: "Science", vibe: "global" },
];

export default function PickupLineGenerator() {
  const [vibe, setVibe] = useState<LineVibe>("indian");
  const { index: rawIdx, drawNext } = useShuffleDeck(LINES.length, "pickup-line");
  const [animKey, setAnimKey] = useState(0);

  const poolIndices = useMemo(
    () =>
      vibe === "all"
        ? LINES.map((_, i) => i)
        : LINES.map((l, i) => (l.vibe === vibe ? i : -1)).filter((i) => i !== -1),
    [vibe]
  );

  const activeIdx = poolIndices.includes(rawIdx)
    ? rawIdx
    : poolIndices[rawIdx % Math.max(1, poolIndices.length)] ?? 0;
  const current = LINES[activeIdx] ?? LINES[0];

  const nextLine = () => {
    setAnimKey((k) => k + 1);
    drawNext(vibe === "all" ? undefined : poolIndices);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Icebreaker Style
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "indian", label: "🇮🇳 Desi / Filmy" },
                { id: "global", label: "🌍 English" },
                { id: "all", label: "✨ All" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setVibe(opt.id);
                  setAnimKey((k) => k + 1);
                  const nextPool =
                    opt.id === "all"
                      ? undefined
                      : LINES.map((x, i) => (x.vibe === opt.id ? i : -1)).filter((i) => i !== -1);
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
          <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Clever Desi filmy charm &amp; lighthearted tech/science puns ready to copy.
          </p>
        </div>

        <ClayButton onClick={nextLine} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Heart className="h-4 w-4" aria-hidden="true" />
            <span>New Line</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Icebreaker"
          copyText={current.line}
          badge={
            <span className="rounded-full bg-[#FFE8F0] px-3 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
              {current.tag}
            </span>
          }
          primaryDisplay={
            <p key={animKey} className="animate-tile-pop text-xl leading-snug sm:text-2xl">
              &ldquo;{current.line}&rdquo;
            </p>
          }
        />
      </div>
    </div>
  );
}
