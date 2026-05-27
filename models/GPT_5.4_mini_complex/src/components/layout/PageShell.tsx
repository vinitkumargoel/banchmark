import type { ReactNode } from "react";
import { Button, Card } from "@/components/ui";

export function PageShell({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }): JSX.Element {
  return <div className="space-y-4"><div className="flex items-center justify-between gap-3"><div><h1 className="text-2xl font-semibold tracking-tight">{title}</h1></div><div className="flex items-center gap-2">{actions}</div></div><Card className="p-[var(--card-pad)]">{children}</Card></div>;
}

export function DevErrorButton({ label = "Throw test error" }: { label?: string }): JSX.Element | null {
  if (!import.meta.env.DEV) return null;
  return <Button tone="ghost" size="sm" className="sr-only" onClick={() => { throw new Error(label); }}>{label}</Button>;
}
