"use client";

import { useMemo, useState } from "react";
import { Clapperboard } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const MOVIES: Array<{
  title: string;
  genre: string;
  year: number;
  origin: "indian" | "global";
  mood: string;
}> = [
  { title: "3 Idiots", genre: "Comedy", year: 2009, origin: "indian", mood: "Feel-good campus classic" },
  { title: "Zindagi Na Milegi Dobara", genre: "Comedy", year: 2011, origin: "indian", mood: "Friendship & road trip magic" },
  { title: "Drishyam", genre: "Mystery", year: 2015, origin: "indian", mood: "Edge-of-seat mastermind thriller" },
  { title: "Laapataa Ladies", genre: "Comedy", year: 2024, origin: "indian", mood: "Heartwarming & clever satire" },
  { title: "Kantara", genre: "Action", year: 2022, origin: "indian", mood: "Folklore power & spectacle" },
  { title: "RRR", genre: "Action", year: 2022, origin: "indian", mood: "High-octane theatrical epic" },
  { title: "Queen", genre: "Comedy", year: 2014, origin: "indian", mood: "Uplifting solo adventure" },
  { title: "Andhadhun", genre: "Mystery", year: 2018, origin: "indian", mood: "Twisty dark comedy thriller" },
  { title: "The Grand Budapest Hotel", genre: "Comedy", year: 2014, origin: "global", mood: "Whimsical & stylish" },
  { title: "Spider-Man: Into the Spider-Verse", genre: "Action", year: 2018, origin: "global", mood: "Vibrant & thrilling" },
  { title: "Spirited Away", genre: "Animation", year: 2001, origin: "global", mood: "Magical & heartwarming" },
  { title: "Interstellar", genre: "Sci-Fi", year: 2014, origin: "global", mood: "Epic cosmic journey" },
];

export default function RandomMoviePicker() {
  const [origin, setOrigin] = useState<"indian" | "global" | "all">("indian");
  const [genre, setGenre] = useState("All");
  const { index: rawIdx, drawNext } = useShuffleDeck(MOVIES.length, "movie-picker");
  const [animKey, setAnimKey] = useState(0);

  const getFilteredIndices = (
    nextOrigin: "indian" | "global" | "all",
    nextGenre: string
  ) => {
    const out: number[] = [];
    MOVIES.forEach((m, i) => {
      const okOrig = nextOrigin === "all" || m.origin === nextOrigin;
      const okGenre = nextGenre === "All" || m.genre === nextGenre;
      if (okOrig && okGenre) out.push(i);
    });
    return out.length > 0 ? out : MOVIES.map((_, i) => i);
  };

  const poolIndices = useMemo(
    () => getFilteredIndices(origin, genre),
    [origin, genre]
  );

  const activeIdx = poolIndices.includes(rawIdx)
    ? rawIdx
    : poolIndices[rawIdx % Math.max(1, poolIndices.length)] ?? 0;
  const current = MOVIES[activeIdx] ?? MOVIES[0];

  const pickMovie = () => {
    setAnimKey((k) => k + 1);
    drawNext(poolIndices);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="space-y-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Cinema Style
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "indian", label: "🇮🇳 Indian Cinema" },
                { id: "global", label: "🌍 World" },
                { id: "all", label: "✨ All" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setOrigin(opt.id);
                  setGenre("All");
                  setAnimKey((k) => k + 1);
                  drawNext(getFilteredIndices(opt.id, "All"));
                }}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  origin === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Filter Genre
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["All", "Action", "Comedy", "Mystery", "Sci-Fi", "Animation"].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGenre(g);
                  setAnimKey((k) => k + 1);
                  drawNext(getFilteredIndices(origin, g));
                }}
                className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  genre === g
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <ClayButton onClick={pickMovie} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Clapperboard className="h-4 w-4" aria-hidden="true" />
            <span>Pick Tonight&apos;s Movie</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Movie Night Pick"
          copyText={`${current.title} (${current.year}) — ${current.genre}`}
          badge={
            <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              {current.origin === "indian" ? "🇮🇳 Indian" : "🌍 World"} • {current.genre} • {current.year}
            </span>
          }
          primaryDisplay={
            <span key={animKey} className="animate-tile-pop inline-block text-2xl sm:text-3xl">
              🎬 {current.title}
            </span>
          }
          subtitle={`Atmosphere: ${current.mood}`}
        />
      </div>
    </div>
  );
}
