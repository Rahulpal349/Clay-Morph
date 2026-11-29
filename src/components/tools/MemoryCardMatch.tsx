"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { MEMORY_EMOJI_POOLS } from "@/lib/fun/games";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

interface CardTile {
  uid: number;
  emoji: string;
  matched: boolean;
}

function createPlaceholderDeck(pairsCount: number): CardTile[] {
  const pool = MEMORY_EMOJI_POOLS[0].slice(0, pairsCount);
  const doubled = [...pool, ...pool];
  return doubled.map((emoji, uid) => ({ uid, emoji, matched: false }));
}

function createShuffledDeck(pairsCount: number, prevPoolIdx = -1): { deck: CardTile[]; poolIdx: number } {
  const poolCandidates = MEMORY_EMOJI_POOLS.map((_, i) => i).filter((i) => i !== prevPoolIdx);
  const poolIdx =
    poolCandidates[Math.floor(Math.random() * poolCandidates.length)] ?? 0;
  const chosenPool = [...MEMORY_EMOJI_POOLS[poolIdx]];
  for (let i = chosenPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chosenPool[i], chosenPool[j]] = [chosenPool[j], chosenPool[i]];
  }
  const chosen = chosenPool.slice(0, pairsCount);
  const doubled = [...chosen, ...chosen];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return {
    deck: doubled.map((emoji, uid) => ({ uid, emoji, matched: false })),
    poolIdx,
  };
}

export default function MemoryCardMatch() {
  const [pairsCount, setPairsCount] = useState(6);
  const [deck, setDeck] = useState<CardTile[]>(() => createPlaceholderDeck(6));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [bestMovesMap, setBestMovesMap] = useLocalState<Record<number, number>>(
    "claytools:memory_best_moves",
    {}
  );
  const [mismatchPair, setMismatchPair] = useState<number[]>([]);
  const timerRef = useRef<number | null>(null);
  const poolIdxRef = useRef(-1);

  // Client-side initial shuffle across varying emoji pools (avoids SSR baking)
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const fresh = createShuffledDeck(6, -1);
      poolIdxRef.current = fresh.poolIdx;
      setDeck(fresh.deck);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetDeck = (nextPairs = pairsCount) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const fresh = createShuffledDeck(nextPairs, poolIdxRef.current);
    poolIdxRef.current = fresh.poolIdx;
    setPairsCount(nextPairs);
    setDeck(fresh.deck);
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
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [a, b] = nextFlipped;
      if (deck[a].emoji === deck[b].emoji) {
        const nextDeck = deck.map((c, i) =>
          i === a || i === b ? { ...c, matched: true } : c
        );
        setDeck(nextDeck);
        setFlippedIndices([]);

        if (nextDeck.every((c) => c.matched)) {
          const prevBest = bestMovesMap[pairsCount];
          if (!prevBest || nextMoves < prevBest) {
            setBestMovesMap({ ...bestMovesMap, [pairsCount]: nextMoves });
          }
        }
      } else {
        setMismatchPair([a, b]);
        timerRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          setMismatchPair([]);
          timerRef.current = null;
        }, 680);
      }
    }
  };

  const matchedPairs = deck.filter((c) => c.matched).length / 2;
  const allWon = matchedPairs === pairsCount;
  const bestForGrid = bestMovesMap[pairsCount];

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[6, 8, 10].map((p) => (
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
          {bestForGrid && (
            <span className="text-[#593CE0] dark:text-[#C4B5FD]">
              Best: {bestForGrid}
            </span>
          )}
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

      <div
        className={`grid gap-2.5 sm:gap-3.5 ${
          pairsCount === 10 ? "grid-cols-4 sm:grid-cols-5" : "grid-cols-4"
        }`}
      >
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
                <span
                  className="absolute inset-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-xl font-black text-white shadow-md"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  ?
                </span>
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
