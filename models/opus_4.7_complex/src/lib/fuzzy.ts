// file: src/lib/fuzzy.ts
/**
 * Hand-rolled fuzzy ranker (no external library). Combines: substring match
 * (earlier = better, prefix + token-prefix bonuses) and, failing that, a
 * subsequence match with a character-distance (gap) penalty. Returns a score
 * where higher is better, or null when the query does not match at all.
 */
export function fuzzyScore(query: string, target: string): number | null {
  const q = query.toLowerCase().trim();
  if (!q) return 0;
  const t = target.toLowerCase();

  const idx = t.indexOf(q);
  if (idx >= 0) {
    let score = 120 - idx;
    if (idx === 0) score += 50;
    if (t.split(/[\s\-_./]+/).some((tok) => tok.startsWith(q))) score += 30;
    return score;
  }

  let cursor = 0;
  let score = 70;
  let last = -1;
  for (const ch of q) {
    const found = t.indexOf(ch, cursor);
    if (found === -1) return null;
    if (last >= 0) score -= (found - last - 1) * 1.5;
    if (found === 0 || /[\s\-_./]/.test(t[found - 1] ?? "")) score += 8;
    last = found;
    cursor = found + 1;
  }
  return Math.max(1, score);
}
