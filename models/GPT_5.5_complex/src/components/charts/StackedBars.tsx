type Row = { label: string; success: number; info: number; danger: number };

export function StackedBars({ rows }: { rows: Row[] }) {
  return (
    <div className="grid gap-3">
      {rows.map((row) => {
        const total = Math.max(1, row.success + row.info + row.danger);
        return (
          <div key={row.label} className="grid gap-1">
            <div className="flex justify-between text-sm"><span>{row.label}</span><span className="text-[var(--text-secondary)]">{total}</span></div>
            <div className="flex h-2 overflow-hidden rounded bg-[var(--bg-surface-2)]">
              <span className="bg-[var(--success-fg)]" style={{ width: `${(row.success / total) * 100}%` }} />
              <span className="bg-[var(--info-fg)]" style={{ width: `${(row.info / total) * 100}%` }} />
              <span className="bg-[var(--danger-fg)]" style={{ width: `${(row.danger / total) * 100}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
