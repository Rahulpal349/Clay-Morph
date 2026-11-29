"use client";

import { useMemo, useState } from "react";
import { Palette } from "lucide-react";
import { getLuckyColorForSeed } from "@/lib/fun/personality";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function LuckyColorOfTheDay() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [name, setName] = useState("");
  const [spinNonce, setSpinNonce] = useState(0);

  const info = useMemo(
    () =>
      getLuckyColorForSeed(
        `${name.trim() || "today"}-${spinNonce}`,
        todayIso
      ),
    [name, spinNonce, todayIso]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Daily Color Aura
        </h2>
        <InputField
          label="Personalize with Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Optional name..."
          leftIcon={<Palette className="h-4 w-4" aria-hidden="true" />}
        />
        <ClayButton
          onClick={() => setSpinNonce((n) => n + 1)}
          className="w-full"
          withArrow
        >
          Refresh Aura Color
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={`Lucky Color — ${todayIso}`}
          copyText={`${info.name} (${info.hex}) — ${info.meaning}`}
          onReset={() => {
            setName("");
            setSpinNonce(0);
          }}
          primaryDisplay={
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                style={{ backgroundColor: info.hex }}
                className="animate-tile-pop h-16 w-16 shrink-0 rounded-2xl border-4 border-white shadow-lg dark:border-[#2C2654]"
              />
              <div>
                <p className="text-2xl font-black sm:text-3xl">{info.name}</p>
                <p className="font-mono text-sm font-bold text-[#5E597B] dark:text-[#C5BFE3]">
                  {info.hex}
                </p>
              </div>
            </div>
          }
          subtitle={`${info.meaning}. Best paired with ${info.pairing}.`}
        />
      </div>
    </div>
  );
}
