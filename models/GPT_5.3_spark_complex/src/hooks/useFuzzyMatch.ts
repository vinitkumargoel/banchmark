export interface FuzzyResult<T> {
  item: T;
  score: number;
}

function tokenPrefixScore(query: string, candidate: string): number {
  const target = candidate.toLowerCase();
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  let score = 0;
  for (const term of terms) {
    if (!target.includes(term)) {
      return -Infinity;
    }
    if (target.startsWith(term)) {
      score += 80;
      continue;
    }
    const parts = target.split(/\W+/);
    if (parts.some((p) => p.startsWith(term))) {
      score += 40;
      continue;
    }
    score += 15;
  }
  return score;
}

function distancePenalty(query: string, candidate: string): number {
  let i = 0;
  let j = 0;
  let cost = 0;
  const a = query.toLowerCase();
  const b = candidate.toLowerCase();
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      j++;
      cost += 1;
    }
  }
  cost += a.length - i;
  return Math.max(0, 80 - cost * 2);
}

export function fuzzyRank<T>(
  items: T[],
  query: string,
  accessor: (item: T) => string,
): FuzzyResult<T>[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return items.map((item) => ({ item, score: 0 }));
  }
  return items
    .map((item) => {
      const text = accessor(item);
      const score = tokenPrefixScore(q, text) + distancePenalty(q, text);
      return { item, score };
    })
    .filter((entry) => entry.score > -Infinity)
    .sort((a, b) => b.score - a.score);
}
