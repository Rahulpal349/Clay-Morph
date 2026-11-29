"use client";

import { useMemo, useState } from "react";
import { Palette } from "lucide-react";
import { parseHexColor, rgbToColorResult } from "@/lib/calculators/generators";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

export default function ColorConverter() {
  const [hexInput, setHexInput] = useState("");

  const parsed = useMemo(() => parseHexColor(hexInput), [hexInput]);
  const color = parsed.ok ? parsed.color : null;

  const updateRgbChannel = (channel: "r" | "g" | "b", val: number) => {
    const base = color?.rgb ?? { r: 124, g: 92, b: 252 };
    const next = rgbToColorResult(
      channel === "r" ? val : base.r,
      channel === "g" ? val : base.g,
      channel === "b" ? val : base.b
    );
    setHexInput(next.hex);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Pick or Enter Color
        </h2>

        <div className="flex items-center gap-3">
          <input
            aria-label="Color picker"
            type="color"
            value={color?.hex ?? "#7C5CFC"}
            onChange={(e) => setHexInput(e.target.value.toUpperCase())}
            className="h-14 w-16 shrink-0 cursor-pointer rounded-2xl border border-[#7C5CFC]/20 bg-white p-1"
          />
          <div className="flex-1">
            <InputField
              label="HEX Code"
              value={hexInput}
              placeholder="e.g. #7C5CFC"
              onChange={(e) => setHexInput(e.target.value)}
              leftIcon={<Palette className="h-4 w-4" aria-hidden="true" />}
              error={hexInput.trim() !== "" && !parsed.ok ? parsed.error : undefined}
            />
          </div>
        </div>

        {color && (
          <div className="space-y-3 pt-1">
            {(
              [
                { key: "r", label: "Red (R)", val: color.rgb.r, accent: "accent-rose-500" },
                { key: "g", label: "Green (G)", val: color.rgb.g, accent: "accent-emerald-500" },
                { key: "b", label: "Blue (B)", val: color.rgb.b, accent: "accent-indigo-500" },
              ] as const
            ).map((ch) => (
              <div key={ch.key}>
                <div className="flex justify-between text-xs font-extrabold text-[#5D5780] dark:text-[#C5BFE3]">
                  <span>{ch.label}</span>
                  <span className="tabular-nums">{ch.val}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={255}
                  value={ch.val}
                  onChange={(e) => updateRgbChannel(ch.key, Number(e.target.value))}
                  className={`mt-1 w-full cursor-pointer ${ch.accent}`}
                />
              </div>
            ))}
          </div>
        )}
      </ClayCard>

      <div className="space-y-5 md:col-span-7">
        <ClayCard>
          <div
            className="flex h-36 flex-col justify-between rounded-[22px] p-5 shadow-inner"
            style={{ backgroundColor: color?.hex ?? "#7C5CFC" }}
          >
            <div className="flex justify-between gap-2">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-black text-[#1E1B3A]">
                Contrast vs White: {color?.contrastVsWhite ?? "—"}:1
              </span>
              <span className="rounded-full bg-[#1E1B3A]/85 px-3 py-1 text-xs font-black text-white">
                Contrast vs Dark: {color?.contrastVsDark ?? "—"}:1
              </span>
            </div>
            <p
              className="font-mono text-2xl font-black"
              style={{
                color:
                  (color?.contrastVsWhite ?? 0) >= (color?.contrastVsDark ?? 0)
                    ? "#FFFFFF"
                    : "#1E1B3A",
              }}
            >
              {color?.hex ?? "Invalid HEX"}
            </p>
          </div>

          {color && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                { label: "HEX", value: color.hex },
                {
                  label: "RGB",
                  value: `rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`,
                },
                {
                  label: "HSL",
                  value: `hsl(${color.hsl.h}, ${color.hsl.s}%, ${color.hsl.l}%)`,
                },
                {
                  label: "CMYK",
                  value: `${color.cmyk.c}%, ${color.cmyk.m}%, ${color.cmyk.y}%, ${color.cmyk.k}%`,
                },
              ].map((fmt) => (
                <div
                  key={fmt.label}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                      {fmt.label}
                    </p>
                    <p className="truncate font-mono text-xs font-black text-[#1E1B3A] sm:text-sm dark:text-white">
                      {fmt.value}
                    </p>
                  </div>
                  <CopyButton text={fmt.value} label="Copy" />
                </div>
              ))}
            </div>
          )}
        </ClayCard>
      </div>
    </div>
  );
}
