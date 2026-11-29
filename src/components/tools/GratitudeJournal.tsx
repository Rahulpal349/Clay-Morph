"use client";

import { useState } from "react";
import { HeartHandshake, Trash2 } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

interface JournalEntry {
  id: string;
  date: string;
  text: string;
}

export default function GratitudeJournal() {
  const [entries, setEntries] = useLocalState<JournalEntry[]>(
    "claytools:gratitude_entries",
    []
  );
  const [note, setNote] = useState("");

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = note.trim();
    if (!clean) return;
    setEntries((prev) => [
      { id: String(Date.now()), date: getTodayLocalIso(), text: clean },
      ...prev,
    ]);
    setNote("");
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Today I Am Grateful For…
          </h2>
        </div>

        <form onSubmit={addEntry} className="space-y-3">
          <textarea
            aria-label="Gratitude reflection"
            rows={5}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write something small or meaningful you appreciated today…"
            className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
          <ClayButton type="submit" className="w-full" withArrow>
            Save Entry Locally
          </ClayButton>
        </form>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Saved Reflections ({entries.length})
          </h2>
          {entries.length > 0 && (
            <ClayButton size="sm" variant="soft" onClick={() => setEntries([])}>
              Clear All
            </ClayButton>
          )}
        </div>

        {entries.length === 0 ? (
          <p className="rounded-2xl bg-[#F8F6FF] p-8 text-center text-sm font-bold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B4AED6]">
            Your gratitude notes stay strictly inside your browser — never sent anywhere.
          </p>
        ) : (
          <div className="max-h-80 space-y-2.5 overflow-y-auto pr-1">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="animate-tile-pop flex items-start justify-between gap-3 rounded-2xl bg-[#FFF6FA] p-4 dark:bg-[#2E1A2A]"
              >
                <div>
                  <p className="text-[11px] font-extrabold text-[#BE185D] dark:text-[#F9A8D4]">
                    {entry.date}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed font-bold text-[#1E1B3A] dark:text-white">
                    {entry.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEntries((prev) => prev.filter((x) => x.id !== entry.id))}
                  aria-label="Delete entry"
                  className="cursor-pointer p-1 text-[#7A7596] hover:text-[#BE123C]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </ClayCard>
    </div>
  );
}
