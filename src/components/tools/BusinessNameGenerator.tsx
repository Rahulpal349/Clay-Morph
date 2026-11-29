"use client";

import { useState } from "react";
import { Briefcase } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

const DESI_SUFFIXES = ["Bazaar", "Wala", "Dukaan", "Sutra", "Seva", "Mitra", "Kendra", "Cart"];
const GLOBAL_SUFFIXES = ["Labs", "Flow", "Forge", "Nest", "Pulse", "Stack", "Bloom", "Spark"];

export default function BusinessNameGenerator() {
  const [keyword, setKeyword] = useState("");
  const [style, setStyle] = useState<"desi" | "global">("desi");
  const [seed, setSeed] = useState(0);

  const raw = (keyword.trim() || (style === "desi" ? "Chai" : "Clay")).replace(/\s+/g, "");
  const cap = raw.charAt(0).toUpperCase() + raw.slice(1);

  const pool = style === "desi" ? DESI_SUFFIXES : GLOBAL_SUFFIXES;
  const domainExt = style === "desi" ? ".in" : ".com";

  const names = pool.map((suf, i) =>
    (i + seed) % 2 === 0 ? `${cap}${suf}` : `${suf}${cap}`
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Brand Style &amp; Seed
        </h2>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "desi", label: "🇮🇳 Desi D2C (.in)" },
              { id: "global", label: "🌍 Tech / SaaS (.com)" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setStyle(opt.id);
                setSeed((s) => s + 1);
              }}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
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
          label="Industry or Core Word"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={style === "desi" ? "e.g. Chai, Kirana, Khadi, Veda" : "e.g. Cloud, Pixel, Aero"}
          leftIcon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
        />
        <ClayButton onClick={() => setSeed((s) => s + 1)} className="w-full" withArrow>
          Generate Brand Ideas
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Startup &amp; Brand Concepts
        </h2>
        <div key={seed} className="grid gap-2.5 sm:grid-cols-2">
          {names.map((n, idx) => (
            <div
              key={n}
              style={{ animationDelay: `${idx * 40}ms` }}
              className="animate-tile-pop flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] px-3.5 py-2.5 dark:bg-[#1B1735]"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[#1E1B3A] dark:text-white">{n}</p>
                <p className="text-[11px] font-bold text-[#615B80] dark:text-[#B4AED6]">
                  {n.toLowerCase()}{domainExt} concept
                </p>
              </div>
              <CopyButton text={n} label="Copy" />
            </div>
          ))}
        </div>
      </ClayCard>
    </div>
  );
}
