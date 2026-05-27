export function createSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function pick<T>(items: readonly T[], rng: () => number): T {
  return items[Math.floor(rng() * items.length)] as T;
}

export function range(size: number): number[] {
  return Array.from({ length: size }, (_, index) => index);
}

export function isoDaysFromNow(days: number, base = Date.now()): string {
  return new Date(base + days * 24 * 60 * 60 * 1000).toISOString();
}

export function isoHoursFromNow(hours: number, base = Date.now()): string {
  return new Date(base + hours * 60 * 60 * 1000).toISOString();
}

export function isoDaysAgo(days: number, base = Date.now()): string {
  return isoDaysFromNow(-days, base);
}
