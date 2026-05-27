function rankCandidate(query: string, candidate: string) {
  const q = query.toLowerCase().trim();
  const c = candidate.toLowerCase();
  if (!q) return 0;
  let score = c.includes(q) ? 100 - c.indexOf(q) : 0;
  for (const token of q.split(/\s+/)) {
    if (c.startsWith(token)) score += 20;
    if (c.includes(token)) score += 10;
  }
  const distancePenalty = Math.abs(c.length - q.length);
  return score - distancePenalty;
}

export function fuzzyFilter<T>(items: T[], query: string, project: (item: T) => string) {
  const normalized = query.trim();
  if (!normalized) return items;
  return [...items]
    .map((item) => ({ item, rank: rankCandidate(normalized, project(item)) }))
    .filter((entry) => entry.rank > 0)
    .sort((left, right) => right.rank - left.rank)
    .map((entry) => entry.item);
}
