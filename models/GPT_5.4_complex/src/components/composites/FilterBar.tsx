import type { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

interface FilterBarProps extends PropsWithChildren {
  className?: string;
}

export function FilterBar({ children, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        "surface flex flex-wrap items-center gap-2 rounded-[var(--radius-card)] p-3",
        className,
      )}
    >
      {children}
    </div>
  );
}
