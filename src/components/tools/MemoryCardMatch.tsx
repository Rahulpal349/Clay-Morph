"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const EMOJIS = ["🚀", "🦄", "🍕", "🎸", "🌈", "💎", "🐙", "🍩"];

interface CardTile {
  uid: number;
  emoji: string;
  matched: boolean;
}

function createShuffledDeck(pairsCount: number): CardTile[] {
  const chosen = EMOJIS.slice(0, pairsCount);
  const doubled = [...chosen, ...chosen];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((emoji, uid) => ({ uid, emoji, matched: false }));
}

export default function MemoryCardMatch() {
  const [pairsCount, setPairsCount] = useState(6);
  const [deck, setDeck] = useState<CardTile[]>(() => createShuffledDeck(6));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [mismatchPair, setMismatchPair] = useState<number[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetDeck = (nextPairs = pairsCount) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPairsCount(nextPairs);
    setDeck(createShuffledDeck(nextPairs));
    setFlippedIndices([]);
    setMismatchPair([]);
    setMoves(0);
  };

  const flipCard = (idx: number) => {
    if (flippedIndices.length >= 2) return;
    if (flippedIndices.includes(idx) || deck[idx].matched) return;

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nextFlipped;
      if (deck[a].emoji === deck[b].emoji) {
        setDeck((prev) =>
          prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
        );
        setFlippedIndices([]);
      } else {
        setMismatchPair([a, b]);
        timerRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          setMismatchPair([]);
          timerRef.current = null;
        }, 700);
      }
    }
  };

  const matchedPairs = deck.filter((c) => c.matched).length / 2;
  const allWon = matchedPairs === pairsCount;

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {[6, 8].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => resetDeck(p)}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                pairsCount === p
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {p * 2} Cards
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-black text-[#1E1B3A] dark:text-white">
          <span>Moves: {moves}</span>
          <span>
            Pairs: {matchedPairs}/{pairsCount}
          </span>
          <ClayButton size="sm" variant="secondary" onClick={() => resetDeck()}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </ClayButton>
        </div>
      </div>

      {allWon && (
        <div className="animate-tile-pop rounded-2xl bg-[#E4F8EC] p-3 text-center text-sm font-black text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
          🎉 All {pairsCount} pairs matched in {moves} moves!
        </div>
      )}

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
        {deck.map((card, idx) => {
          const isOpen = flippedIndices.includes(idx) || card.matched;
          const isMismatch = mismatchPair.includes(idx);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => flipCard(idx)}
              aria-label={isOpen ? card.emoji : `Hidden card ${idx + 1}`}
              className={`relative h-20 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] sm:h-24 ${
                isMismatch ? "animate-clay-shake" : ""
              }`}
              style={{ perspective: "700px" }}
            >
              <div
                className="relative h-full w-full transition-transform duration-300"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isOpen ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Back */}
                <span
                  className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-xl font-black text-white shadow-md"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  ?
                </span>

                {/* Face */}
                <span
                  className={`absolute inset-0 flex items-center justify-center rounded-2xl border-2 text-3xl shadow-sm sm:text-4xl ${
                    card.matched
                      ? "border-[#22C55E] bg-[#E4F8EC] dark:bg-[#1D3E2E]"
                      : "border-[#7C5CFC]/25 bg-white dark:bg-[#252046]"
                  }`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  {card.emoji}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </ClayCard>
  );
}
