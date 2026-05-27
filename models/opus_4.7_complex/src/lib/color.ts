// file: src/lib/color.ts

/** Deterministic, theme-safe avatar/tile palette (white foreground on all). */
const PALETTE = [
  "#ef4444", "#f97316", "#f59e0b", "#65a30d", "#16a34a", "#0d9488",
  "#0891b2", "#2563eb", "#4f46e5", "#7c3aed", "#c026d3", "#db2777",
];

/** Stable 32-bit string hash (FNV-1a-ish). */
export function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Pick a deterministic background color for a name/key. */
export function deterministicColor(key: string): string {
  return PALETTE[hashString(key) % PALETTE.length] ?? PALETTE[0]!;
}

/** Up to two initials from a person/workspace name. */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}
