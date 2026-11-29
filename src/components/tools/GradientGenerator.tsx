"use client";

import { useState } from "react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function GradientGenerator() {
  const [colorA, setColorA] = useState("#8B6DFF");
  const [colorB, setColorB] = useState("#EC4899");
  const [angle, setAngle] = useState(135);

  const cssValue = `linear-gradient(${angle}deg, ${colorA} 0%, ${colorB} 100%)`;

  const randomize = () => {
    const randHex = () =>
      `#${Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, "0")
        .toUpperCase()}`;
    setColorA(randHex());
    setColorB(randHex());
    setAngle(Math.floor(Math.random() * 24) * 15);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Gradient Controls
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="grad-a" className="text-xs font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Start Color
            </label>
            <input
              id="grad-a"
              type="color"
              value={colorA}
              onChange={(e) => setColorA(e.target.value)}
              className="clay-input mt-1 h-12 w-full cursor-pointer p-1"
            />
          </div>
          <div>
            <label htmlFor="grad-b" className="text-xs font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              End Color
            </label>
            <input
              id="grad-b"
              type="color"
              value={colorB}
              onChange={(e) => setColorB(e.target.value)}
              className="clay-input mt-1 h-12 w-full cursor-pointer p-1"
            />
          </div>
        </div>

        <div>
          <label htmlFor="grad-angle" className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Angle: {angle}°
          </label>
          <input
            id="grad-angle"
            type="range"
            min={0}
            max={360}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-[#7C5CFC]"
          />
        </div>

        <ClayButton onClick={randomize} variant="secondary" className="w-full" withArrow>
          Surprise Gradient
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-4">
        <div
          className="h-52 w-full rounded-3xl shadow-inner transition-all duration-200 sm:h-64"
          style={{ background: cssValue }}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
          <code className="truncate font-mono text-xs font-bold text-[#1E1B3A] dark:text-white">
            background: {cssValue};
          </code>
          <CopyButton text={`background: ${cssValue};`} label="Copy CSS" />
        </div>
      </ClayCard>
    </div>
  );
}
