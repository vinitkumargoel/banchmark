import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { Portal, useInitialFocus, useOutsidePointerDown, useRestoreFocus } from "./shared";
import { IconButton } from "./Button";

function OverlayShell({ open, onOpenChange, children, title, className, width = "max-w-lg" }: { open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode; title: string; className?: string; width?: string }): JSX.Element | null {
  const ref = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  useFocusTrap(ref, open, () => onOpenChange(false));
  useRestoreFocus(open, triggerRef);
  useInitialFocus(open, ref);
  useOutsidePointerDown(ref, () => onOpenChange(false));
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);
  if (!open) return null;
  return <Portal><div className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--bg-overlay)] p-0 sm:items-center sm:p-4"><div ref={ref} role="dialog" aria-modal="true" className={cn("relative max-h-[92vh] w-full overflow-hidden rounded-t-[var(--radius-modal)] border border-[var(--border)] bg-[var(--bg-surface)] sm:rounded-[var(--radius-modal)]", width, className)}><div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3"><div className="text-sm font-semibold">{title}</div><IconButton aria-label="Close dialog" tone="ghost" onClick={() => onOpenChange(false)}><X className="h-4 w-4" /></IconButton></div>{children}</div></div></Portal>;
}

export function Dialog(props: { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode; className?: string }): JSX.Element | null {
  return <OverlayShell {...props} width="max-w-2xl" />;
}

export function Drawer(props: { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode; className?: string }): JSX.Element | null {
  return <OverlayShell {...props} width="max-w-[680px]" />;
}

export function Popover({ open, children, className }: { open: boolean; children: React.ReactNode; className?: string }): JSX.Element | null {
  if (!open) return null;
  return createPortal(<div className={cn("rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-popover)]", className)}>{children}</div>, document.body);
}

export function Tooltip({ label, children }: { label: string; children: ReactNode }): JSX.Element {
  return <span className="group relative inline-flex">{children}<span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 hidden -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-chip)] border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] text-[var(--text-secondary)] shadow-[var(--shadow-popover)] group-hover:block group-focus-within:block">{label}</span></span>;
}

export function Menu({ open, items, onSelect }: { open: boolean; items: { id: string; label: string; shortcut?: string }[]; onSelect: (id: string) => void }): JSX.Element | null {
  const [active, setActive] = useState(0);
  if (!open) return null;
  return <Portal><div className="fixed inset-0 z-50" onClick={() => onSelect("close")}><div className="absolute right-4 top-14 w-56 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-popover)]" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => {
    if (event.key === "ArrowDown") setActive((index) => Math.min(items.length - 1, index + 1));
    if (event.key === "ArrowUp") setActive((index) => Math.max(0, index - 1));
    if (event.key === "Enter") onSelect(items[active]?.id ?? "");
  }}>{items.map((item, index) => <button key={item.id} className={cn("flex w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 text-left text-sm", index === active ? "bg-[var(--bg-surface-2)]" : "")} onMouseEnter={() => setActive(index)} onClick={() => onSelect(item.id)}>{item.label}<span className="text-xs text-[var(--text-tertiary)]">{item.shortcut}</span></button>)}</div></div></Portal>;
}
