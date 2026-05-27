// file: src/components/ui/Skeleton.tsx
import { cn } from "@/lib/cn";

interface SkeletonProps {
  className?: string;
  /** Visually-hidden status text announced while loading. */
  label?: string;
}

export function Skeleton({ className, label }: SkeletonProps) {
  return (
    <div className={cn("animate-pulse rounded-control bg-surface-2", className)} aria-hidden>
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
}

/** Multi-line text skeleton. */
export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("space-y-2", className)} role="status" aria-label="Loading">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 animate-pulse rounded bg-surface-2"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
          aria-hidden
        />
      ))}
    </div>
  );
}
