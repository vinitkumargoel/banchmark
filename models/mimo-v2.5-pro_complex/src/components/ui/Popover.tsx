import { type ReactNode, useState, useRef, useEffect } from "react";
import clsx from "clsx";

interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: "start" | "center" | "end";
  side?: "bottom" | "top";
  className?: string;
}

export function Popover({
  trigger,
  children,
  align = "end",
  side = "bottom",
  className,
}: PopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  const alignStyles = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
  };

  return (
    <div ref={ref} className="relative inline-flex">
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <div
          className={clsx(
            "absolute z-50 min-w-[200px] mt-1",
            "bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-card)]",
            "shadow-[var(--shadow-overlay)]",
            side === "bottom" ? "top-full" : "bottom-full mb-1",
            alignStyles[align],
            className
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
