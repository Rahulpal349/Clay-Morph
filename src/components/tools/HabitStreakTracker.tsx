"use client";

import { useState } from "react";
import { Check, Flame, Plus, Trash2 } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";

interface HabitItem {
  id: string;
  title: string;
  streak: number;
  lastCheckedDate: string;
}

export default function HabitStreakTracker() {
  const today = getTodayLocalIso();
  const [habits, setHabits] = useLocalState<HabitItem[]>("claytools:habits", []);
  const [input, setInput] = useState("");

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = input.trim();
    if (!title) return;
    setHabits((prev) => [
      { id: String(Date.now()), title, streak: 0, lastCheckedDate: "" },
      ...prev,
    ]);
    setInput("");
  };

  const toggleToday = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        if (h.lastCheckedDate === today) {
          return { ...h, streak: Math.max(0, h.streak - 1), lastCheckedDate: "" };
        }
        return { ...h, streak: h.streak + 1, lastCheckedDate: today };
      })
    );
  };

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5">
      <form onSubmit={addHabit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a daily habit (e.g. Read 20 mins, Walk 8k steps)…"
          aria-label="New habit name"
          className="clay-input min-h-12 flex-1 px-4 text-base font-bold text-[#1E1B3A] dark:text-white"
        />
        <button
          type="submit"
          aria-label="Add habit"
          className="clay-cta flex h-12 shrink-0 cursor-pointer items-center gap-1.5 px-5 text-xs font-extrabold"
        >
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </form>

      {habits.length === 0 ? (
        <p className="rounded-2xl bg-[#F8F6FF] p-8 text-center text-sm font-bold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B4AED6]">
          Add your first daily habit above to start tracking your streaks privately in your browser.
        </p>
      ) : (
        <div className="space-y-3">
          {habits.map((h) => {
            const doneToday = h.lastCheckedDate === today;
            return (
              <div
                key={h.id}
                className="animate-clay-reveal flex items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleToday(h.id)}
                    aria-label={doneToday ? `Uncheck ${h.title}` : `Check ${h.title}`}
                    className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all active:scale-90 ${
                      doneToday
                        ? "bg-[#22C55E] text-white shadow-sm"
                        : "border-2 border-[#7C5CFC]/25 bg-white text-transparent dark:bg-[#252046]"
                    }`}
                  >
                    <Check className="h-5 w-5" />
                  </button>
                  <span className="truncate text-sm font-black text-[#1E1B3A] dark:text-white">
                    {h.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3DC] px-3 py-1 text-xs font-black text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    {h.streak}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHabits((prev) => prev.filter((x) => x.id !== h.id))}
                    aria-label={`Delete ${h.title}`}
                    className="cursor-pointer p-1.5 text-[#7A7596] hover:text-[#BE123C] dark:text-[#A9A2CC]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ClayCard>
  );
}
