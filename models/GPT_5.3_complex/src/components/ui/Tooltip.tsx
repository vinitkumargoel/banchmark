import { useState } from "react";
import type { ReactNode } from "react";

interface TooltipProps {
  label: string;
  children: ReactNode;
}

export function Tooltip({ label, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      {open ? (
        <span className="absolute left-1/2 top-full z-30 mt-2 -translate-x-1/2 rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-1 text-xs">
          {label}
        </span>
      ) : null}
    </span>
  );
}
