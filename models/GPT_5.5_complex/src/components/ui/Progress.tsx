type Props = { value: number; label?: string };

export function Progress({ value, label }: Props) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {label ? <div className="mb-1 text-xs text-[var(--text-secondary)]">{label}</div> : null}
      <div className="h-2 overflow-hidden rounded bg-[var(--bg-surface-2)]">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
