/**
 * Cryptographically strong, unbiased randomness + zero-repeat ShuffleBag
 * and deterministic daily seed helpers.
 */

export function cryptoRandomUint32(): number {
  if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") {
    const arr = new Uint32Array(1);
    globalThis.crypto.getRandomValues(arr);
    return arr[0];
  }
  return Math.floor(Math.random() * 0x100000000);
}

/**
 * Unbiased float in [0, 1) backed by crypto.getRandomValues().
 */
export function cryptoRandomFloat(): number {
  return cryptoRandomUint32() / 0x100000000;
}

/**
 * Unbiased integer in [min, max] inclusive using rejection sampling
 * so modulo bias never skews outcomes.
 */
export function cryptoRandomInt(min: number, max: number): number {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  const range = hi - lo + 1;
  const maxValid = Math.floor(0x100000000 / range) * range;
  let candidate = cryptoRandomUint32();
  while (candidate >= maxValid) {
    candidate = cryptoRandomUint32();
  }
  return lo + (candidate % range);
}

export function cryptoShuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(0, i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * ShuffleBag ensures every item in a pool is drawn once before reshuffling,
 * and never deals the exact same item twice in a row across bag boundaries.
 */
export class ShuffleBag<T> {
  private readonly items: readonly T[];
  private bag: T[] = [];
  private lastDrawn: T | null = null;

  constructor(items: readonly T[]) {
    this.items = [...items];
    this.refill();
  }

  private refill() {
    if (this.items.length === 0) {
      this.bag = [];
      return;
    }
    const next = cryptoShuffle(this.items);
    if (this.items.length > 1 && this.lastDrawn !== null && next[0] === this.lastDrawn) {
      const swapIdx = cryptoRandomInt(1, next.length - 1);
      [next[0], next[swapIdx]] = [next[swapIdx], next[0]];
    }
    this.bag = next;
  }

  next(): T {
    if (this.items.length === 0) {
      throw new Error("ShuffleBag cannot draw from an empty item list.");
    }
    if (this.bag.length === 0) {
      this.refill();
    }
    const drawn = this.bag.shift() as T;
    this.lastDrawn = drawn;
    return drawn;
  }
}

export function hashStringUint32(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getLocalDateKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function pickSeededItem<T>(items: readonly T[], seedKey: string): T {
  const rng = mulberry32(hashStringUint32(seedKey));
  return items[Math.floor(rng() * items.length)] ?? items[0];
}

