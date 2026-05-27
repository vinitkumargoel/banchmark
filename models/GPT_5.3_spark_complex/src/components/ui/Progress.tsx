interface ProgressProps {
  value: number;
  max?: number;
}

export function Progress({ value, max = 100 }: ProgressProps) {
  return (
    <div className="h-2 w-full rounded-full bg-[var(--bg-surface-2)]">
      <div
        className="h-2 rounded-full bg-[var(--accent)]"
        style={{ width: `${Math.min(100, (value / max) * 100)}%` }}
      />
    </div>
  );
}

