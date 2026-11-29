"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";

const BACKDROPS = [
  { id: "shock", label: "😱 Mind Blown", bg: "from-[#8B6DFF] via-[#6D4AF6] to-[#4338CA]" },
  { id: "party", label: "🎉 Celebration", bg: "from-[#F472B6] via-[#EC4899] to-[#BE185D]" },
  { id: "chill", label: "😎 Cool Mode", bg: "from-[#38BDF8] via-[#0284C7] to-[#1E3A8A]" },
  { id: "coffee", label: "☕ Monday Fuel", bg: "from-[#FB923C] via-[#EA580C] to-[#9A3412]" },
];

export default function MemeCaptionGenerator() {
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [backdropId, setBackdropId] = useState("shock");
  const current = BACKDROPS.find((b) => b.id === backdropId) ?? BACKDROPS[0];

  const downloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const g = ctx.createLinearGradient(0, 0, 800, 600);
    g.addColorStop(0, "#8B6DFF");
    g.addColorStop(1, "#4338CA");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 600);

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#1E1B3A";
    ctx.lineWidth = 8;
    ctx.font = "900 54px sans-serif";

    const t = (topText || "WHEN THE BUILD").toUpperCase();
    const b = (bottomText || "PASSES FIRST TRY").toUpperCase();

    ctx.strokeText(t, 400, 95, 720);
    ctx.fillText(t, 400, 95, 720);
    ctx.font = "900 110px sans-serif";
    ctx.fillText(current.label.split(" ")[0], 400, 330);
    ctx.font = "900 54px sans-serif";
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
        <InputField
          label="Top Text"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
          placeholder="WHEN THE CODE"
        />
        <InputField
          label="Bottom Text"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
          placeholder="WORKS ON THE FIRST TRY"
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
                className={`min-h-10 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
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
