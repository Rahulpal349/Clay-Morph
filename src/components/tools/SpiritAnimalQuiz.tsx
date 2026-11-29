"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

type Archetype = "owl" | "dolphin" | "tiger" | "fox" | "wolf" | "elephant";

const QUESTIONS: Array<{
  prompt: string;
  options: Array<{ text: string; type: Archetype }>;
}> = [
  {
    prompt: "How do you tackle a big new weekend project?",
    options: [
      { text: "Research every detail quietly before starting", type: "owl" },
      { text: "Jump in boldly and rally friends along", type: "tiger" },
      { text: "Find a clever shortcut nobody noticed", type: "fox" },
      { text: "Make it playful and brainstorm out loud", type: "dolphin" },
    ],
  },
  {
    prompt: "Pick your ideal recharge spot:",
    options: [
      { text: "Calm forest cabin or quiet balcony at dusk", type: "wolf" },
      { text: "Warm sunny coast with waves and laughter", type: "dolphin" },
      { text: "Cozy library corner with tea and notes", type: "owl" },
      { text: "A lively group dinner with favorite people", type: "elephant" },
    ],
  },
  {
    prompt: "When friends ask for help, what role do you play?",
    options: [
      { text: "The steady rock who remembers everything", type: "elephant" },
      { text: "The sharp strategist who unlocks roadblocks", type: "fox" },
      { text: "The loyal protector who stands beside them", type: "wolf" },
      { text: "The hype spark pushing them to believe", type: "tiger" },
    ],
  },
  {
    prompt: "Choose a signature rhythm:",
    options: [
      { text: "Curious night owl doing deep thinking", type: "owl" },
      { text: "Spontaneous burst of morning momentum", type: "tiger" },
      { text: "Balanced team player who loves harmony", type: "wolf" },
      { text: "Lighthearted multitasker chasing joy", type: "dolphin" },
    ],
  },
];

const RESULTS: Record<
  Archetype,
  { emoji: string; name: string; tagline: string; traits: string[] }
> = {
  owl: { emoji: "🦉", name: "Wise Barn Owl", tagline: "Calm observer, sharp thinker, and detail spotter.", traits: ["Deep Focus", "Quiet Intuition", "Problem Solver"] },
  dolphin: { emoji: "🐬", name: "Playful Dolphin", tagline: "Curious communicator who turns tasks into fun.", traits: ["Social Spark", "Quick Wit", "Optimistic"] },
  tiger: { emoji: "🐅", name: "Bold Bengal Tiger", tagline: "Decisive, ambitious, and ready for the leap.", traits: ["Courageous", "High Drive", "Natural Leader"] },
  fox: { emoji: "🦊", name: "Clever Red Fox", tagline: "Resourceful creative who thinks three steps ahead.", traits: ["Adaptable", "Inventive", "Charming"] },
  wolf: { emoji: "🐺", name: "Loyal Timber Wolf", tagline: "Fiercely dependable teammate with strong instincts.", traits: ["Loyal", "Steady", "Protective"] },
  elephant: { emoji: "🐘", name: "Gentle Elephant", tagline: "Wise anchor with a huge heart and sharp memory.", traits: ["Empathetic", "Grounded", "Trusted Advisor"] },
};

export default function SpiritAnimalQuiz() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<Archetype[]>([]);

  const handleChoose = (type: Archetype) => {
    setPicks((prev) => [...prev, type]);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setPicks([]);
  };

  const winnerType: Archetype | null =
    step >= QUESTIONS.length && picks.length > 0
      ? (Object.entries(
          picks.reduce<Record<string, number>>((acc, t) => {
            acc[t] = (acc[t] ?? 0) + 1;
            return acc;
          }, {})
        ).sort((a, b) => b[1] - a[1])[0][0] as Archetype)
      : null;

  const res = winnerType ? RESULTS[winnerType] : null;

  return (
    <ClayCard padding="lg" className="mx-auto max-w-2xl">
      {!res ? (
        <div key={step} className="animate-clay-reveal space-y-5">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#5537DF] dark:text-[#C4B5FD]">
            <span>Question {step + 1} of {QUESTIONS.length}</span>
            <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#EFEAFF] dark:bg-[#2A244D]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B6DFF] to-[#6341EC] transition-all duration-300"
              style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          <h2 className="text-xl font-black text-[#1E1B3A] sm:text-2xl dark:text-white">
            {QUESTIONS[step].prompt}
          </h2>

          <div className="grid gap-3">
            {QUESTIONS[step].options.map((opt) => (
              <button
                key={opt.text}
                type="button"
                onClick={() => handleChoose(opt.type)}
                className="clay-card-interactive cursor-pointer rounded-2xl border border-[#7C5CFC]/15 bg-[#FAF9FF] p-4 text-left text-sm font-extrabold text-[#1E1B3A] hover:border-[#7C5CFC]/40 hover:bg-white dark:border-[#A78BFA]/20 dark:bg-[#1B1735] dark:text-white dark:hover:bg-[#26204A]"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-tile-pop space-y-5 text-center">
          <span className="inline-block text-6xl" aria-hidden="true">
            {res.emoji}
          </span>
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#5537DF] uppercase dark:text-[#C4B5FD]">
              Your Spirit Animal
            </p>
            <h2 className="mt-1 text-3xl font-black text-[#1E1B3A] dark:text-white">
              {res.name}
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
              {res.tagline}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {res.traits.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#ECE8FF] px-3.5 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
              >
                ✨ {t}
              </span>
            ))}
          </div>
          <div className="pt-2">
            <ClayButton onClick={reset}>
              <span className="inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </span>
            </ClayButton>
          </div>
        </div>
      )}
    </ClayCard>
  );
}
