"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const LINES = [
  { line: "Are you Wi-Fi? Because I feel a really strong connection right here.", tag: "Techy" },
  { line: "If you were a triangle, you'd definitely be acute one.", tag: "Nerdy" },
  { line: "Do you have a map? I keep getting lost looking at your smile.", tag: "Classic" },
  { line: "Are you a charger? Because without you I'd be at 1%.", tag: "Sweet" },
  { line: "Even CSS flexbox couldn't align me better with anyone else.", tag: "Dev Humor" },
  { line: "Are you made of copper and tellurium? Because you're Cu-Te.", tag: "Science" },
];

export default function PickupLineGenerator() {
  const { index: idx, drawNext } = useShuffleDeck(LINES.length, "pickup-line");
  const [animKey, setAnimKey] = useState(0);

  const nextLine = () => {
    setAnimKey((k) => k + 1);
    drawNext();
  };

  const current = LINES[idx] ?? LINES[0];

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-4">
        <div>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Charming One-Liners
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Clever, friendly, and punny icebreakers ready to copy &amp; share.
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
