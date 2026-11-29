"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const INKS = [
  { id: "#1E3A8A", label: "Royal Blue" },
  { id: "#1E1B3A", label: "Ink Black" },
  { id: "#5537DF", label: "Gel Violet" },
  { id: "#BE123C", label: "Crimson" },
];

export default function TextToHandwriting() {
  const [text, setText] = useState("");
  const [ink, setInk] = useState("#1E3A8A");
  const [ruled, setRuled] = useState(true);

  const displayText =
    text || "Write your study notes, quotes, or assignment lines here…";

  const exportPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 650;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFDF6";
    ctx.fillRect(0, 0, 900, 650);

    if (ruled) {
      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 1.2;
      for (let y = 70; y < 620; y += 38) {
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(860, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "#FCA5A5";
      ctx.beginPath();
      ctx.moveTo(95, 25);
      ctx.lineTo(95, 625);
      ctx.stroke();
    }

    ctx.fillStyle = ink;
    ctx.font = "italic 28px Georgia, 'Brush Script MT', cursive";
    const words = (text || "ClayTools Notebook").split(/\s+/);
    let line = "";
    let y = 64;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 720) {
        ctx.fillText(line, 110, y);
        line = w;
        y += 38;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 110, y);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "claytools-handwriting.png";
    a.click();
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Notebook Settings
        </h2>
        <textarea
          aria-label="Text to convert to handwriting"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type paragraphs or notes to convert onto lined paper…"
          className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
        />

        <div>
          <p className="mb-1.5 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Pen Ink Color
          </p>
          <div className="flex flex-wrap gap-2">
            {INKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setInk(item.id)}
                className={`min-h-10 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  ink === item.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={ruled}
            onChange={(e) => setRuled(e.target.checked)}
            className="h-4 w-4 accent-[#7C5CFC]"
          />
          <span>Show ruled notebook lines</span>
        </label>

        <ClayButton onClick={exportPng} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Page PNG</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7">
        <div
          className="min-h-72 rounded-2xl border border-[#E2E8F0] p-6 pl-10 shadow-inner"
          style={{
            backgroundColor: "#FFFDF6",
            backgroundImage: ruled
              ? "linear-gradient(#CBD5E1 1px, transparent 1px)"
              : undefined,
            backgroundSize: ruled ? "100% 2.1rem" : undefined,
            color: ink,
            fontFamily: "'Segoe Script', 'Brush Script MT', Georgia, cursive",
            lineHeight: "2.1rem",
          }}
        >
          <p className="whitespace-pre-wrap text-lg italic">{displayText}</p>
        </div>
      </ClayCard>
    </div>
  );
}
