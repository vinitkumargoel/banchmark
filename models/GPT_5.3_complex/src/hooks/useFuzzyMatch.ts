export interface RankedItem<T> {
  score: number;
  item: T;
}

function tokenPrefixScore(query: string, text: string): number {
  return text
    .split(/\s+/)
    .reduce((sum, token) => (token.startsWith(query) ? sum + 8 : sum), 0);
}

function distancePenalty(query: string, text: string): number {
  const start = text.indexOf(query);
  if (start < 0) return 1000;
  return start;
}

export function fuzzyRank<T>(items: T[], query: string, accessor: (item: T) => string): RankedItem<T>[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) {
    return items.map((item, index) => ({ item, score: 100 - index }));
  }
  return items
    .map((item) => {
      const text = accessor(item).toLowerCase();
      const hasSubstring = text.includes(normalized);
      if (!hasSubstring) {
        return { item, score: -10000 };
      }
      const tokenBonus = tokenPrefixScore(normalized, text);
      const penalty = distancePenalty(normalized, text);
      const score = 200 + tokenBonus - penalty;
      return { item, score };
    })
    .filter((entry) => entry.score > -10000)
    .sort((a, b) => b.score - a.score);
}
