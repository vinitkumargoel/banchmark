export interface FuzzyCandidate<T> {
  id: string;
  label: string;
  value: T;
  scope?: string;
}

function distancePenalty(query: string, label: string): number {
  const a = query.toLowerCase();
  const b = label.toLowerCase();
  let score = 0;
  for (let index = 0; index < Math.min(a.length, b.length); index += 1) {
    if (a[index] !== b[index]) score += 1;
  }
  return score + Math.abs(a.length - b.length) * 0.25;
}

export function fuzzyRank<T>(query: string, candidates: readonly FuzzyCandidate<T>[]): FuzzyCandidate<T>[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...candidates];
  return [...candidates]
    .map((candidate) => {
      const label = candidate.label.toLowerCase();
      const tokens = label.split(/[\s/:-]+/g);
      let score = 1000;
      if (label.includes(q)) score -= 120;
      if (tokens.some((token) => token.startsWith(q))) score -= 80;
      score -= Math.min(40, label.indexOf(q) >= 0 ? label.indexOf(q) : 40);
      score -= distancePenalty(q, candidate.label);
      return { candidate, score };
    })
    .sort((left, right) => left.score - right.score)
    .map((entry) => entry.candidate);
}
