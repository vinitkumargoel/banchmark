import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function RadioGroup({ children, className }: HTMLAttributes<HTMLDivElement>): JSX.Element {
  return <div role="radiogroup" className={cn("flex gap-2", className)}>{children}</div>;
}

export function Progress({ value, className }: { value: number; className?: string }): JSX.Element {
  return <div className={cn("h-2 rounded-full bg-[var(--bg-surface-2)]", className)}><div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>;
}

export function Skeleton({ className }: { className?: string }): JSX.Element {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-[var(--radius-control)] bg-[var(--bg-surface-2)]", className)} />;
}

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }): JSX.Element {
  return <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] border border-dashed border-[var(--border)] bg-[var(--bg-surface)] p-8 text-center">{icon}<div className="text-sm font-medium">{title}</div><p className="max-w-md text-sm text-[var(--text-secondary)]">{description}</p>{action}</div>;
}

export function Pagination({ page, totalPages, onPage }: { page: number; totalPages: number; onPage: (page: number) => void }): JSX.Element {
  return <div className="flex items-center gap-2"><button className="rounded border border-[var(--border)] px-2 py-1 text-sm" onClick={() => onPage(Math.max(1, page - 1))}>Prev</button><span className="text-xs text-[var(--text-secondary)]">{page} / {totalPages}</span><button className="rounded border border-[var(--border)] px-2 py-1 text-sm" onClick={() => onPage(Math.min(totalPages, page + 1))}>Next</button></div>;
}

export function KbdHint({ children }: { children: ReactNode }): JSX.Element {
  return <kbd className="rounded border border-[var(--border)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">{children}</kbd>;
}
