"use client";

import { useMemo, useState } from "react";
import { Clapperboard } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const MOVIES = [
  { title: "The Grand Budapest Hotel", genre: "Comedy", year: 2014, mood: "Whimsical & stylish" },
  { title: "Spider-Man: Into the Spider-Verse", genre: "Action", year: 2018, mood: "Vibrant & thrilling" },
  { title: "Spirited Away", genre: "Animation", year: 2001, mood: "Magical & heartwarming" },
  { title: "Knives Out", genre: "Mystery", year: 2019, mood: "Sharp whodunit fun" },
  { title: "Interstellar", genre: "Sci-Fi", year: 2014, mood: "Epic cosmic journey" },
  { title: "Paddington 2", genre: "Comedy", year: 2017, mood: "Pure cozy joy" },
  { title: "Arrival", genre: "Sci-Fi", year: 2016, mood: "Thoughtful & emotional" },
  { title: "The Mitchells vs. the Machines", genre: "Animation", year: 2021, mood: "Fast family laughs" },
];

export default function RandomMoviePicker() {
  const [genre, setGenre] = useState("All");
  const { index: rawIdx, drawNext } = useShuffleDeck(MOVIES.length, "movie-picker");
  const [animKey, setAnimKey] = useState(0);

  const poolIndices = useMemo(
    () =>
      genre === "All"
        ? MOVIES.map((_, i) => i)
        : MOVIES.map((m, i) => (m.genre === genre ? i : -1)).filter((i) => i !== -1),
    [genre]
  );

  const activeIdx = poolIndices.includes(rawIdx) ? rawIdx : poolIndices[0] ?? 0;
  const current = MOVIES[activeIdx] ?? MOVIES[0];

  const pickMovie = () => {
    setAnimKey((k) => k + 1);
    drawNext(genre === "All" ? undefined : poolIndices);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Filter Genre
        </h2>
        <div className="flex flex-wrap gap-2">
          {["All", "Action", "Comedy", "Sci-Fi", "Mystery", "Animation"].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGenre(g);
                const nextPool =
                  g === "All"
                    ? undefined
                    : MOVIES.map((m, i) => (m.genre === g ? i : -1)).filter((i) => i !== -1);
                drawNext(nextPool);
              }}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                genre === g
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {g}
            </button>
          ))}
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
              {current.genre} • {current.year}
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
