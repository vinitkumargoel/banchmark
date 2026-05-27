import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({ tabs, activeId, onChange, className }: { tabs: { id: string; label: string }[]; activeId: string; onChange: (id: string) => void; className?: string }): JSX.Element {
  return <div className={cn("flex gap-1 rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] p-1", className)}>{tabs.map((tab) => <button key={tab.id} className={cn("rounded-[var(--radius-chip)] px-3 py-1 text-sm", activeId === tab.id ? "bg-[var(--bg-surface)] text-[var(--text-primary)]" : "text-[var(--text-secondary)]")} onClick={() => onChange(tab.id)}>{tab.label}</button>)}</div>;
}
