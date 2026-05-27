export function KbdHint({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-[var(--radius-chip)] border border-[var(--border)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
      {children}
    </kbd>
  );
}
