interface ProgressProps {
  value: number;
}

export function Progress({ value }: ProgressProps) {
  return (
    <div className="h-2 w-full rounded-full bg-[var(--bg-surface-2)]">
      <div className="h-2 rounded-full bg-[var(--accent)]" style={{ width: `${Math.max(0, Math.min(value, 100))}%` }} />
    </div>
  );
}
