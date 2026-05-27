export type Ranked<T> = { item: T; score: number };

export function fuzzyRank<T>(items: T[], query: string, label: (item: T) => string): Ranked<T>[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return items.map((item, index) => ({ item, score: 1000 - index }));
  return items
    .map((item) => ({ item, score: scoreText(label(item).toLowerCase(), needle) }))
    .filter((ranked) => ranked.score > 0)
    .sort((a, b) => b.score - a.score);
}

function scoreText(text: string, query: string): number {
  if (text === query) return 1000;
  if (text.includes(query)) return 700 - text.indexOf(query);
  const tokens = text.split(/[\s/-]+/);
  if (tokens.some((token) => token.startsWith(query))) return 620;
  let cursor = 0;
  let misses = 0;
  for (const char of query) {
    const found = text.indexOf(char, cursor);
    if (found < 0) return 0;
    misses += found - cursor;
    cursor = found + 1;
  }
  return Math.max(80, 420 - misses * 8 - text.length);
}
