"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Picks a random integer in [0, length - 1], avoiding `exclude` when length > 1.
 */
export function pickRandomIndexAvoiding(length: number, exclude: number | null = null): number {
  if (length <= 1) return 0;
  let candidate = Math.floor(Math.random() * length);
  if (exclude !== null && candidate === exclude) {
    candidate = (candidate + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return candidate;
}

/**
 * Builds a Fisher-Yates shuffled index bag [0..length-1].
 * When length > 1 and `avoidFirst` is provided, guarantees bag[0] !== avoidFirst.
 */
export function createShuffleBag(length: number, avoidFirst: number | null = null): number[] {
  if (length <= 0) return [0];
  const bag = Array.from({ length }, (_, i) => i);
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  if (length > 1 && avoidFirst !== null && bag[0] === avoidFirst) {
    const swapIdx = 1 + Math.floor(Math.random() * (length - 1));
    [bag[0], bag[swapIdx]] = [bag[swapIdx], bag[0]];
  }
  return bag;
}

function readLastSessionIndex(storageKey?: string): number | null {
  if (!storageKey || typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(`claytools:deck:${storageKey}`);
    if (raw === null) return null;
    const n = Number(raw);
    return Number.isInteger(n) ? n : null;
  } catch {
    return null;
  }
}

function writeLastSessionIndex(storageKey: string | undefined, idx: number) {
  if (!storageKey || typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(`claytools:deck:${storageKey}`, String(idx));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

/**
 * SSR-safe zero-repeat shuffle-bag index hook.
 * Starts cleanly at index 0 during SSR build to avoid hydration mismatches,
 * then immediately schedules a client-side shuffled index (avoiding the last seen
 * session index) on mount and cycles through a full Fisher-Yates shuffle bag.
 */
export function useShuffleDeck(length: number, storageKey?: string) {
  const safeLen = Math.max(1, length);
  const [index, setIndex] = useState(0);
  const bagRef = useRef<number[]>([]);
  const posRef = useRef(0);
  const currentRef = useRef(0);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const prevSeen = readLastSessionIndex(storageKey);
      const freshBag = createShuffleBag(safeLen, prevSeen);
      bagRef.current = freshBag;
      posRef.current = 0;
      const first = freshBag[0] ?? 0;
      currentRef.current = first;
      writeLastSessionIndex(storageKey, first);
      setIndex(first);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [safeLen, storageKey]);

  const drawNext = useCallback(
    (allowedIndices?: number[]): number => {
      if (allowedIndices && allowedIndices.length > 0) {
        const pool =
          allowedIndices.length > 1
            ? allowedIndices.filter((i) => i !== currentRef.current)
            : allowedIndices;
        const pick = pool[Math.floor(Math.random() * pool.length)] ?? allowedIndices[0];
        currentRef.current = pick;
        writeLastSessionIndex(storageKey, pick);
        setIndex(pick);
        return pick;
      }

      if (bagRef.current.length !== safeLen) {
        bagRef.current = createShuffleBag(safeLen, currentRef.current);
        posRef.current = 0;
      } else {
        posRef.current += 1;
        if (posRef.current >= bagRef.current.length) {
          bagRef.current = createShuffleBag(safeLen, currentRef.current);
          posRef.current = 0;
        }
      }

      const nextVal = bagRef.current[posRef.current] ?? 0;
      currentRef.current = nextVal;
      writeLastSessionIndex(storageKey, nextVal);
      setIndex(nextVal);
      return nextVal;
    },
    [safeLen, storageKey]
  );

  return { index, drawNext, setIndex };
}
