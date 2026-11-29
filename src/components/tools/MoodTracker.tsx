"use client";

import { useState } from "react";
import { useLocalState } from "@/lib/useLocalState";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const MOODS = [
  { id: "rad", emoji: "🤩", label: "Amazing", tint: "bg-[#DCFCE7] text-[#15803D] dark:bg-[#193A2A] dark:text-[#86EFAC]" },
  { id: "happy", emoji: "😊", label: "Happy", tint: "bg-[#ECE8FF] text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]" },
  { id: "calm", emoji: "😌", label: "Calm", tint: "bg-[#E5F3FF] text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]" },
  { id: "tired", emoji: "😴", label: "Low Energy", tint: "bg-[#FFF3DC] text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]" },
  { id: "stressed", emoji: "😤", label: "Stressed", tint: "bg-[#FFE8F0] text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]" },
];

interface MoodEntry {
  id: string;
  date: string;
  moodId: string;
  note: string;
}

export default function MoodTracker() {
  const [entries, setEntries] = useLocalState<MoodEntry[]>("claytools:moods", []);
  const [selected, setSelected] = useState("happy");
  const [note, setNote] = useState("");

  const saveMood = (e: React.FormEvent) => {
    e.preventDefault();
    const today = getTodayLocalIso();
    setEntries((prev) => [
      { id: String(Date.now()), date: today, moodId: selected, note: note.trim() },
      ...prev.slice(0, 29),
    ]);
    setNote("");
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          How Are You Feeling?
        </h2>
        <form onSubmit={saveMood} className="space-y-4">
          <div className="grid grid-cols-5 gap-2">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelected(m.id)}
                className={`flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-2xl p-1.5 text-center transition-all active:scale-90 ${
                  selected === m.id
                    ? "bg-[#6D4AF6] text-white shadow-md scale-105"
                    : "bg-[#F8F6FF] text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]"
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="mt-1 text-[10px] font-extrabold">{m.label}</span>
              </button>
            ))}
          </div>

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional short note about today…"
            aria-label="Mood note"
            className="clay-input min-h-11 w-full px-3.5 text-base font-bold text-[#1E1B3A] dark:text-white"
          />

          <ClayButton type="submit" className="w-full" withArrow>
            Log Today&apos;s Mood
          </ClayButton>
        </form>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Mood History ({entries.length})
          </h2>
          {entries.length > 0 && (
            <ClayButton size="sm" variant="soft" onClick={() => setEntries([])}>
              Clear
            </ClayButton>
          )}
        </div>

        {entries.length === 0 ? (
          <p className="rounded-2xl bg-[#F8F6FF] p-6 text-center text-sm font-bold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B4AED6]">
            Select your mood and log an entry — saved locally in your browser.
          </p>
        ) : (
          <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
            {entries.map((entry) => {
              const meta = MOODS.find((m) => m.id === entry.moodId) ?? MOODS[1];
              return (
                <div
                  key={entry.id}
                  className="animate-tile-pop flex items-start justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl" aria-hidden="true">{meta.emoji}</span>
                    <div>
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${meta.tint}`}>
                        {meta.label}
                      </span>
                      {entry.note && (
                        <p className="mt-1 text-sm font-bold text-[#1E1B3A] dark:text-white">
                          {entry.note}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#615B80] dark:text-[#B4AED6]">
                    {entry.date}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </ClayCard>
    </div>
  );
}
