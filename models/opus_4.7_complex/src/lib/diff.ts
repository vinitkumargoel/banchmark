// file: src/lib/diff.ts
export type DiffType = "same" | "add" | "del";
export interface DiffRow {
  type: DiffType;
  left: string | null;
  right: string | null;
}

/** LCS-based line diff producing aligned rows for a two-column view. */
export function diffLines(aText: string, bText: string): DiffRow[] {
  const a = aText.split("\n");
  const b = bText.split("\n");
  const n = a.length;
  const m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i]![j] = a[i] === b[j] ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);
    }
  }
  const rows: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      rows.push({ type: "same", left: a[i]!, right: b[j]! });
      i++;
      j++;
    } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) {
      rows.push({ type: "del", left: a[i]!, right: null });
      i++;
    } else {
      rows.push({ type: "add", left: null, right: b[j]! });
      j++;
    }
  }
  while (i < n) rows.push({ type: "del", left: a[i++]!, right: null });
  while (j < m) rows.push({ type: "add", left: null, right: b[j++]! });
  return rows;
}
