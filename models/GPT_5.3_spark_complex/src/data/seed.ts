function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Seeded {
  seed: number;
}

export const createRng = (seed = 1234): (() => number) => mulberry32(seed);

export function pickOne<T>(items: T[], random: () => number, start = 0): T {
  if (!items.length) {
    throw new Error('Cannot pick from an empty list');
  }
  const normalizedStart = Math.min(Math.max(start, 0), items.length - 1);
  const index = Math.floor(normalizedStart + random() * (items.length - normalizedStart));
  const found = items[index];
  if (found !== undefined) {
    return found;
  }
  return items[0] as T;
}

export function pickMany<T>(
  items: T[],
  count: number,
  random: () => number,
): T[] {
  const out: T[] = [];
  const used = new Set<number>();
  while (out.length < count) {
    const idx = Math.floor(random() * items.length);
    if (used.has(idx)) {
      continue;
    }
    used.add(idx);
    const value = items[idx];
    if (value !== undefined) {
      out.push(value);
    }
  }
  return out;
}

export function dateShift(days: number, random: () => number): string {
  const d = new Date();
  d.setDate(d.getDate() + days + Math.floor(random() * 5) - 2);
  d.setHours(d.getHours() + Math.floor(random() * 24));
  return d.toISOString();
}

export function dateNowShift(days: number): string {
  const now = new Date('2026-05-26T00:00:00.000Z');
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return date.toISOString();
}
