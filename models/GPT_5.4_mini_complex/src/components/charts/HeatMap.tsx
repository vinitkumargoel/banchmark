import { cn } from "@/lib/utils";

export function HeatMap({ matrix, labels }: { matrix: number[][]; labels: { x: string[]; y: string[] } }): JSX.Element {
  return <div className="grid gap-1">{matrix.map((row, rowIndex) => <div key={labels.y[rowIndex]} className="grid grid-cols-6 gap-1">{row.map((value, colIndex) => <div key={`${rowIndex}-${colIndex}`} className={cn("rounded-[var(--radius-chip)] border border-[var(--border-subtle)] p-2 text-center text-xs", value > 8 ? "bg-[var(--danger-bg)]" : value > 4 ? "bg-[var(--warning-bg)]" : value > 0 ? "bg-[var(--info-bg)]" : "bg-[var(--bg-surface-2)]")}>{value}</div>)}<div className="pl-1 text-xs text-[var(--text-secondary)]">{labels.y[rowIndex]}</div></div>)}</div>;
}
