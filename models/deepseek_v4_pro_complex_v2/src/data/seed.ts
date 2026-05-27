// file: src/data/seed.ts
// Simple deterministic pseudo-random number generator (mulberry32)
export function createRng(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let idCounter = 0;
export function nextId(prefix: string): string {
  idCounter++;
  return `${prefix}-${String(idCounter).padStart(5, "0")}`;
}

export function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

export function pickN<T>(arr: T[], n: number, rng: () => number): T[] {
  const shuffled = [...arr].sort(() => rng() - 0.5);
  return shuffled.slice(0, n);
}

export function randomInt(min: number, max: number, rng: () => number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function randomDate(daysAgoMin: number, daysAgoMax: number, rng: () => number): string {
  const days = randomInt(daysAgoMin, daysAgoMax, rng);
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(randomInt(8, 18, rng), randomInt(0, 59, rng));
  return d.toISOString();
}

export function daysFromNow(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}
