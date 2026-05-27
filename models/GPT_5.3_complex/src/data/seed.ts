import type { ID, ISO } from "../types";

const SEED = 9173;

export function seededNumber(input: string): number {
  let hash = SEED;
  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 31 + input.charCodeAt(index)) >>> 0;
  }
  return hash;
}

export function pickFrom<T>(items: readonly T[], key: string): T {
  const idx = seededNumber(key) % items.length;
  return items[idx] as T;
}

export function pickMany<T>(items: readonly T[], key: string, count: number): T[] {
  const selected: T[] = [];
  const seen = new Set<number>();
  let cursor = seededNumber(key);
  while (selected.length < count && seen.size < items.length) {
    const idx = cursor % items.length;
    if (!seen.has(idx)) {
      seen.add(idx);
      selected.push(items[idx] as T);
    }
    cursor = (cursor * 1664525 + 1013904223) >>> 0;
  }
  return selected;
}

export function makeDate(offsetDays: number): ISO {
  const now = new Date("2026-05-01T10:00:00.000Z");
  now.setUTCDate(now.getUTCDate() + offsetDays);
  return now.toISOString();
}

export function id(prefix: string, index: number, width = 4): ID {
  const value = `${index}`.padStart(width, "0");
  return `${prefix}-${value}`;
}
