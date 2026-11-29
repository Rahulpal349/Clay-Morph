"use client";

import { useState } from "react";
import { Laugh } from "lucide-react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const JOKES = [
  { setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs!" },
  { setup: "Why did the math book look so sad?", punchline: "Because it had too many problems." },
  { setup: "What do you call a fake noodle?", punchline: "An Impasta!" },
  { setup: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field!" },
  { setup: "What kind of cheese isn't yours?", punchline: "Nacho cheese!" },
  { setup: "How does a penguin build its house?", punchline: "Igloos it together!" },
  { setup: "Why do Java developers wear glasses?", punchline: "Because they don't C#!" },
  { setup: "Why couldn't the bicycle stand up by itself?", punchline: "Because it was two-tired!" },
];

export default function RandomJokeGenerator() {
  const { index: idx, drawNext } = useShuffleDeck(JOKES.length, "random-joke");
  const [showPunchline, setShowPunchline] = useState(false);

  const joke = JOKES[idx] ?? JOKES[0];

  const nextJoke = () => {
    drawNext();
    setShowPunchline(false);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Clean Dad &amp; Tech Jokes
        </h2>
        <div className="grid gap-2.5">
          {!showPunchline && (
            <ClayButton onClick={() => setShowPunchline(true)} withArrow>
              Reveal Punchline 😄
            </ClayButton>
          )}
          <ClayButton
            variant={showPunchline ? "primary" : "secondary"}
            onClick={nextJoke}
            withArrow
          >
            <span className="inline-flex items-center gap-2">
              <Laugh className="h-4 w-4" aria-hidden="true" />
              <span>Next Joke</span>
            </span>
          </ClayButton>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Setup & Punchline"
          copyText={`${joke.setup} ${joke.punchline}`}
          primaryDisplay={
            <p key={idx} className="animate-clay-reveal text-xl leading-snug sm:text-2xl">
              {joke.setup}
            </p>
          }
          subtitle={
            showPunchline ? (
              <span className="animate-tile-pop inline-block font-black text-[#593CE0] dark:text-[#C4B5FD]">
                → {joke.punchline}
              </span>
            ) : (
              "Click Reveal Punchline to see the answer!"
            )
          }
        />
      </div>
    </div>
  );
}
