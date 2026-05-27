// file: src/data/seed.ts
import type { ISO } from "@/types/core";

/** Deterministic PRNG (mulberry32). Same seed → same sequence every reload. */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Rng = () => number;

export function randInt(rng: Rng, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function pick<T>(rng: Rng, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)] ?? arr[0]!;
}

export function shuffle<T>(rng: Rng, arr: readonly T[]): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export function pickN<T>(rng: Rng, arr: readonly T[], n: number): T[] {
  return shuffle(rng, arr).slice(0, Math.min(n, arr.length));
}

export function chance(rng: Rng, p: number): boolean {
  return rng() < p;
}

/** Weighted pick from [value, weight] pairs. */
export function weighted<T>(rng: Rng, entries: ReadonlyArray<readonly [T, number]>): T {
  const total = entries.reduce((s, [, w]) => s + w, 0);
  let r = rng() * total;
  for (const [value, w] of entries) {
    r -= w;
    if (r <= 0) return value;
  }
  return entries[entries.length - 1]![0];
}

/** Module-load reference time; data floats with the real "now" so the app
 *  always feels current, while RNG-driven choices stay fully deterministic. */
export const NOW = new Date();
const DAY = 86_400_000;

export function isoOffsetDays(days: number, rng?: Rng): ISO {
  const jitter = rng ? Math.floor(rng() * DAY) : 0;
  return new Date(NOW.getTime() + days * DAY + jitter).toISOString();
}

export const isoDaysAgo = (days: number, rng?: Rng): ISO => isoOffsetDays(-days, rng);

/** Pad a numeric id into a code, e.g. code("CTL", 219, 5) → "CTL-00219". */
export function code(prefix: string, n: number, width = 4): string {
  return `${prefix}-${String(n).padStart(width, "0")}`;
}
