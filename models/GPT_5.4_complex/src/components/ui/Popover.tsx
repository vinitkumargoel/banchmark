import { ReactNode, useEffect, useRef } from "react";
import { Portal } from "@/components/ui/portal";

interface PopoverProps {
  anchorRef: React.RefObject<HTMLElement>;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  width?: number;
}

export function Popover({ anchorRef, open, onClose, children, width = 320 }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!ref.current?.contains(target) && !anchorRef.current?.contains(target)) onClose();
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [anchorRef, onClose, open]);

  if (!open || !anchorRef.current) return null;
  const rect = anchorRef.current.getBoundingClientRect();
  return (
    <Portal>
      <div
        ref={ref}
        className="shadow-overlay fixed z-50 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
        style={{ top: rect.bottom + 8, left: Math.max(12, rect.right - width), width }}
      >
        {children}
      </div>
    </Portal>
  );
}
