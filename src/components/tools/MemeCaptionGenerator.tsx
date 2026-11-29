"use client";

import { useState } from "react";
import { Download, Sparkles } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";

const BACKDROPS = [
  {
    id: "chai",
    label: "☕ Chai Pe Charcha",
    bg: "from-[#FB923C] via-[#EA580C] to-[#9A3412]",
    hexA: "#FB923C",
    hexB: "#9A3412",
  },
  {
    id: "desi",
    label: "🇮🇳 Desi Swag",
    bg: "from-[#F59E0B] via-[#EC4899] to-[#7C3AED]",
    hexA: "#F59E0B",
    hexB: "#7C3AED",
  },
  {
    id: "shock",
    label: "😱 Mind Blown",
    bg: "from-[#8B6DFF] via-[#6D4AF6] to-[#4338CA]",
    hexA: "#8B6DFF",
    hexB: "#4338CA",
  },
  {
    id: "party",
    label: "🎉 Celebration",
    bg: "from-[#F472B6] via-[#EC4899] to-[#BE185D]",
    hexA: "#F472B6",
    hexB: "#BE185D",
  },
  {
    id: "chill",
    label: "😎 Cool Mode",
    bg: "from-[#38BDF8] via-[#0284C7] to-[#1E3A8A]",
    hexA: "#38BDF8",
    hexB: "#1E3A8A",
  },
];

const DESI_PRESETS = [
  {
    label: "Sharma Ji Ka Beta",
    top: "SHARMA JI KA BETA GOT 99.8%",
    bottom: "MUMMY: DEKHO PHONE USE NAHI KARTA",
    theme: "desi",
  },
  {
    label: "Log Kya Kahenge",
    top: "ME TRYING SOMETHING NEW",
    bottom: "RELATIVES: LOG KYA KAHENGE?!",
    theme: "shock",
  },
  {
    label: "Chai Supremacy",
    top: "BUGS IN PRODUCTION AT 5 PM",
    bottom: "PEHLE EK CUP MASALA CHAI PIYENGE",
    theme: "chai",
  },
  {
    label: "Goa Trip Group",
    top: "FRIEND: CHALO GOA NEXT WEEKEND!",
    bottom: "24 HOURS LATER: ONLY 1 PERSON REPLIES",
    theme: "chill",
  },
  {
    label: "Mummy Tiffin Box",
    top: "EXPECTING ICE CREAM IN FREEZER",
    bottom: "ACTUALLY IT'S FROZEN HARA MATAR",
    theme: "party",
  },
];

export default function MemeCaptionGenerator() {
  const [topText, setTopText] = useState("BUGS IN PRODUCTION AT 5 PM");
  const [bottomText, setBottomText] = useState("PEHLE EK CUP MASALA CHAI PIYENGE");
  const [backdropId, setBackdropId] = useState("chai");
  const current = BACKDROPS.find((b) => b.id === backdropId) ?? BACKDROPS[0];

  const downloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const g = ctx.createLinearGradient(0, 0, 800, 600);
    g.addColorStop(0, current.hexA);
    g.addColorStop(1, current.hexB);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 600);

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#1E1B3A";
    ctx.lineWidth = 8;
    ctx.font = "900 44px sans-serif";

    const t = (topText || "TOP CAPTION").toUpperCase();
    const b = (bottomText || "BOTTOM CAPTION").toUpperCase();

    ctx.strokeText(t, 400, 92, 720);
    ctx.fillText(t, 400, 92, 720);
    ctx.font = "900 115px sans-serif";
    ctx.fillText(current.label.split(" ")[0], 400, 335);
    ctx.font = "900 44px sans-serif";
    ctx.strokeText(b, 400, 520, 720);
    ctx.fillText(b, 400, 520, 720);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "claytools-meme.png";
    a.click();
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Caption Maker
        </h2>

        <div>
          <p className="mb-1.5 flex items-center gap-1 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>🇮🇳 Quick Desi Meme Templates</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DESI_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setTopText(p.top);
                  setBottomText(p.bottom);
                  setBackdropId(p.theme);
                }}
                className="min-h-8 cursor-pointer rounded-full bg-[#FFF3DC] px-3 py-1 text-[11px] font-extrabold text-[#B45309] transition-colors hover:bg-[#FDE68A] dark:bg-[#443118] dark:text-[#FDE047]"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <InputField
          label="Top Text"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
          placeholder="SHARMA JI KA BETA"
        />
        <InputField
          label="Bottom Text"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
          placeholder="PEHLE CHAI PIYENGE"
        />

        <div>
          <p className="mb-1.5 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Reaction Theme
          </p>
          <div className="flex flex-wrap gap-2">
            {BACKDROPS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBackdropId(b.id)}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  backdropId === b.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <ClayButton onClick={downloadPng} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export Meme PNG</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex items-center justify-center">
        <div
          className={`flex aspect-[4/3] w-full flex-col items-center justify-between rounded-3xl bg-gradient-to-br p-6 text-center text-white shadow-lg ${current.bg}`}
        >
          <p className="text-xl font-black tracking-wide uppercase drop-shadow-md sm:text-2xl">
            {topText || "TOP CAPTION"}
          </p>
          <span className="animate-tile-pop text-7xl" aria-hidden="true">
            {current.label.split(" ")[0]}
          </span>
          <p className="text-xl font-black tracking-wide uppercase drop-shadow-md sm:text-2xl">
            {bottomText || "BOTTOM CAPTION"}
          </p>
        </div>
      </ClayCard>
    </div>
  );
}
