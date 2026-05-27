import type { ReactNode } from "react";

type Props = { label: string; children: ReactNode };

export function Tooltip({ label, children }: Props) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1 text-xs text-[var(--text-secondary)] group-hover:block">
        {label}
      </span>
    </span>
  );
}
