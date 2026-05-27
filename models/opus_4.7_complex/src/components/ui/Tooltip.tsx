// file: src/components/ui/Tooltip.tsx
import { useRef, useState, type ReactNode } from "react";
import { Portal } from "./Portal";
import { useAnchoredPosition, type Placement } from "@/hooks/useAnchoredPosition";
import { cn } from "@/lib/cn";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: Placement;
  delay?: number;
  disabled?: boolean;
  className?: string;
}

export function Tooltip({ content, children, placement = "top", delay = 300, disabled = false, className }: TooltipProps) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const pos = useAnchoredPosition(anchorRef, floatingRef, open, placement, 6);

  const show = () => {
    if (disabled) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
  };

  return (
    <span
      ref={anchorRef}
      className="inline-flex"
      onPointerEnter={show}
      onPointerLeave={hide}
      onFocusCapture={show}
      onBlurCapture={hide}
    >
      {children}
      {open && content && (
        <Portal>
          <div
            ref={floatingRef}
            role="tooltip"
            style={{ position: "fixed", top: pos.top, left: pos.left, visibility: pos.ready ? "visible" : "hidden" }}
            className={cn(
              "pointer-events-none z-[60] max-w-xs rounded-control border border-subtle bg-surface px-2 py-1 text-[12px] text-primary shadow-pop",
              className,
            )}
          >
            {content}
          </div>
        </Portal>
      )}
    </span>
  );
}
