import type { ReactNode } from "react";
import { useState, useRef, useEffect } from "react";
import { clsx } from "clsx";

interface PopoverProps {
  trigger: (open: boolean, setOpen: (v: boolean) => void) => ReactNode;
  content: (close: () => void) => ReactNode;
  align?: "start" | "end" | "center";
  side?: "bottom" | "top";
  className?: string;
  contentClassName?: string;
}

export function Popover({
  trigger,
  content,
  align = "start",
  side = "bottom",
  contentClassName,
}: PopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const alignStyles: Record<string, string> = {
    start: "left-0",
    end: "right-0",
    center: "left-1/2 -translate-x-1/2",
  };

  const sideStyles: Record<string, string> = {
    bottom: "top-full mt-1",
    top: "bottom-full mb-1",
  };

  return (
    <div ref={containerRef} className="relative inline-flex">
      {trigger(open, setOpen)}
      {open && (
        <div
          className={clsx(
            "absolute z-40 min-w-[180px] bg-[var(--bg-surface)] border border-[var(--border)]",
            "rounded-[8px] shadow-lg animate-fade-in",
            alignStyles[align],
            sideStyles[side],
            contentClassName
          )}
        >
          {content(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
