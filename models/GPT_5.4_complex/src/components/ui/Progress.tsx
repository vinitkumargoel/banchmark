export function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 rounded-full bg-[var(--bg-surface-2)]">
      <div
        className="h-2 rounded-full bg-[var(--accent)]"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
