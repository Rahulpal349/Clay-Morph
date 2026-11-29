"use client";

import { useEffect, useRef, useState } from "react";
import { MAGIC_8_ANSWERS } from "@/lib/fun/personality";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";

export default function Magic8Ball() {
  const [question, setQuestion] = useState("");
  const [shaking, setShaking] = useState(false);
  const [answer, setAnswer] = useState<(typeof MAGIC_8_ANSWERS)[number] | null>(null);
  const [shakeCount, setShakeCount] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shakeBall = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setShaking(true);
    setShakeCount((c) => c + 1);

    timerRef.current = window.setTimeout(() => {
      const pick =
        MAGIC_8_ANSWERS[Math.floor(Math.random() * MAGIC_8_ANSWERS.length)];
      setAnswer(pick);
      setShaking(false);
      timerRef.current = null;
    }, 650);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Ask a Yes / No Question
        </h2>
        <InputField
          label="Your Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Will my project ship cleanly?"
          onKeyDown={(e) => {
            if (e.key === "Enter") shakeBall();
          }}
        />
        <ClayButton onClick={shakeBall} className="w-full" withArrow>
          {shaking ? "Shaking…" : "Shake Magic 8 Ball"}
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex flex-col items-center justify-center py-8 text-center">
        <button
          type="button"
          onClick={shakeBall}
          aria-label="Shake the Magic 8 Ball"
          key={shakeCount}
          className={`relative flex h-56 w-56 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#2B254B] via-[#17132E] to-[#0B0818] shadow-[0_24px_48px_-14px_rgba(30,27,58,0.65),inset_0_10px_24px_rgba(167,139,250,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC] sm:h-64 sm:w-64 ${
            shaking ? "animate-ball-wobble" : "transition-transform hover:scale-[1.02]"
          }`}
        >
          {/* Specular gloss highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-9 h-12 w-20 -rotate-25 rounded-full bg-white/15 blur-sm"
          />

          {/* Liquid Triangle Answer Window */}
          <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#3D3570] bg-gradient-to-br from-[#19143A] to-[#0F0B24] p-3 shadow-inner sm:h-36 sm:w-36">
            {shaking ? (
              <span className="animate-pulse text-xs font-extrabold tracking-widest text-[#C4B5FD] uppercase">
                Swirling…
              </span>
            ) : answer ? (
              <div className="animate-tile-pop flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B3DF0] to-[#3B1FA8] p-2.5 text-center shadow-[0_0_24px_rgba(124,92,252,0.5)]">
                <span className="text-xs leading-tight font-black text-white uppercase">
                  {answer.text}
                </span>
              </div>
            ) : (
              <span className="text-5xl font-black text-white">8</span>
            )}
          </div>
        </button>

        <p className="mt-4 text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
          Tap the sphere or button anytime to shake again.
        </p>
      </ClayCard>
    </div>
  );
}
