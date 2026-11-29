"use client";

import { useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";
import { ClayCard } from "@/components/ui/ClayCard";

interface BucketGoal {
  id: string;
  text: string;
  done: boolean;
}

export default function BucketListMaker() {
  const [goals, setGoals] = useLocalState<BucketGoal[]>("claytools:bucket_list", []);
  const [input, setInput] = useState("");

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = input.trim();
    if (!clean) return;
    setGoals((prev) => [{ id: String(Date.now()), text: clean, done: false }, ...prev]);
    setInput("");
  };

  const completed = goals.filter((g) => g.done).length;
  const pct = goals.length > 0 ? Math.round((completed / goals.length) * 100) : 0;

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Your Dreams &amp; Adventures
        </h2>
        <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
          {completed} / {goals.length} achieved ({pct}%)
        </span>
      </div>

      {goals.length > 0 && (
        <div className="h-2.5 overflow-hidden rounded-full bg-[#EFEAFF] dark:bg-[#2A244D]">
          <div
            className="h-full bg-gradient-to-r from-[#8B6DFF] to-[#22C55E] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      )}

      <form onSubmit={addGoal} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a dream goal (e.g. See Northern Lights, Learn Piano)…"
          aria-label="Bucket list item"
          className="clay-input min-h-12 flex-1 px-4 text-base font-bold text-[#1E1B3A] dark:text-white"
        />
        <button
          type="submit"
          aria-label="Add goal"
          className="clay-cta flex h-12 shrink-0 cursor-pointer items-center gap-1.5 px-5 text-xs font-extrabold"
        >
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </form>

      {goals.length === 0 ? (
        <p className="rounded-2xl bg-[#F8F6FF] p-8 text-center text-sm font-bold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B4AED6]">
          Add your bucket list goals above — stored privately in localStorage.
        </p>
      ) : (
        <div className="space-y-2.5">
          {goals.map((g) => (
            <div
              key={g.id}
              className="animate-clay-reveal flex items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setGoals((prev) =>
                      prev.map((x) => (x.id === g.id ? { ...x, done: !x.done } : x))
                    )
                  }
                  aria-label={`Toggle ${g.text}`}
                  className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all ${
                    g.done
                      ? "bg-[#22C55E] text-white"
                      : "border-2 border-[#7C5CFC]/25 bg-white text-transparent dark:bg-[#252046]"
                  }`}
                >
                  <Check className="h-4 w-4" />
                </button>
                <span
                  className={`truncate text-sm font-black ${
                    g.done
                      ? "text-[#7A7596] line-through"
                      : "text-[#1E1B3A] dark:text-white"
                  }`}
                >
                  {g.text}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setGoals((prev) => prev.filter((x) => x.id !== g.id))}
                aria-label={`Remove ${g.text}`}
                className="cursor-pointer p-1.5 text-[#7A7596] hover:text-[#BE123C]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </ClayCard>
  );
}
