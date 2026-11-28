"use client";

import { useEffect, useRef, useState } from "react";
import { formatNumber } from "@/lib/format";

interface AnimatedNumberProps {
  value: number;
  formatter?: (val: number) => string;
  durationMs?: number;
  className?: string;
}

/**
 * Smoothly animates numeric transitions in results using requestAnimationFrame.
 * Respects `prefers-reduced-motion` and avoids synchronous setState inside effects.
 */
export function AnimatedNumber({
  value,
  formatter = (n) => formatNumber(n),
  durationMs = 260,
  className = "",
}: AnimatedNumberProps) {
  const [animatedValue, setAnimatedValue] = useState<number>(value);
  const previousRef = useRef<number>(value);

  useEffect(() => {
    if (!Number.isFinite(value)) {
      previousRef.current = value;
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !Number.isFinite(previousRef.current)) {
      previousRef.current = value;
      const snapId = requestAnimationFrame(() => setAnimatedValue(value));
      return () => cancelAnimationFrame(snapId);
    }

    const from = previousRef.current;
    const to = value;
    if (from === to) return;

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const interpolated = from + (to - from) * eased;
      setAnimatedValue(progress >= 1 ? to : interpolated);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        previousRef.current = to;
      }
    };

    frameId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frameId);
      previousRef.current = value;
    };
  }, [value, durationMs]);

  const shown = Number.isFinite(value) ? animatedValue : value;

  return (
    <span className={`tabular-nums ${className}`}>
      {Number.isFinite(value) ? formatter(shown) : "—"}
    </span>
  );
}
