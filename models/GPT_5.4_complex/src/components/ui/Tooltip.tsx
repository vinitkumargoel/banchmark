import { ReactNode, useState } from "react";
import { Portal } from "@/components/ui/portal";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open ? (
        <Portal>
          <span className="fixed z-50 rounded-[var(--radius-chip)] bg-[var(--accent)] px-2 py-1 text-xs text-[var(--accent-fg)] shadow-overlay">
            {content}
          </span>
        </Portal>
      ) : null}
    </span>
  );
}
