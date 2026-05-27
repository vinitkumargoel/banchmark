import type { ReactNode, KeyboardEvent } from "react";
import { useRef, useState, useEffect } from "react";
import { clsx } from "clsx";
import { Check } from "lucide-react";

export interface MenuItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  description?: string;
  disabled?: boolean;
  checked?: boolean;
  danger?: boolean;
  separator?: boolean;
  onClick?: () => void;
}

interface MenuProps {
  items: MenuItem[];
  trigger: (open: boolean, setOpen: (v: boolean) => void) => ReactNode;
  align?: "start" | "end";
  side?: "bottom" | "top";
  className?: string;
}

export function Menu({ items, trigger, align = "start", side = "bottom", className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") { setOpen(false); return; }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown as unknown as EventListener);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown as unknown as EventListener);
    };
  }, [open]);

  useEffect(() => {
    if (open) setFocused(0);
    else setFocused(-1);
  }, [open]);

  useEffect(() => {
    if (focused >= 0) itemRefs.current[focused]?.focus();
  }, [focused]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const actionItems = items.filter((i) => !i.separator && !i.disabled);
    const currentIdx = actionItems.findIndex((_, i) => i === focused);
    if (e.key === "ArrowDown") { e.preventDefault(); setFocused((f) => Math.min(f + 1, actionItems.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setFocused((f) => Math.max(f - 1, 0)); }
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (currentIdx >= 0) { actionItems[currentIdx]?.onClick?.(); setOpen(false); }
    }
  }

  const alignStyles: Record<string, string> = { start: "left-0", end: "right-0" };
  const sideStyles: Record<string, string> = { bottom: "top-full mt-1", top: "bottom-full mb-1" };

  return (
    <div ref={containerRef} className="relative inline-flex" onKeyDown={handleKeyDown}>
      {trigger(open, setOpen)}
      {open && (
        <div
          className={clsx(
            "absolute z-40 min-w-[160px] bg-[var(--bg-surface)] border border-[var(--border)]",
            "rounded-[8px] py-1 animate-fade-in",
            alignStyles[align],
            sideStyles[side],
            className
          )}
          role="menu"
        >
          {items.map((item, idx) =>
            item.separator ? (
              <div key={item.id} className="my-1 border-t border-[var(--border-subtle)]" />
            ) : (
              <button
                key={item.id}
                ref={(el) => { itemRefs.current[idx] = el; }}
                role="menuitem"
                disabled={item.disabled}
                onClick={() => { item.onClick?.(); setOpen(false); }}
                className={clsx(
                  "w-full flex items-center gap-2.5 px-3 py-1.5 text-sm text-left",
                  "transition-colors duration-100",
                  "disabled:opacity-40 disabled:cursor-not-allowed",
                  item.danger
                    ? "text-[var(--danger-fg)] hover:bg-[var(--danger-bg)]"
                    : "text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]"
                )}
              >
                {item.icon && (
                  <span className={clsx("shrink-0", item.danger ? "text-[var(--danger-fg)]" : "text-[var(--text-tertiary)]")}>
                    {item.icon}
                  </span>
                )}
                <span className="flex-1">{item.label}</span>
                {item.checked && <Check size={12} className="shrink-0 text-[var(--accent)]" />}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
