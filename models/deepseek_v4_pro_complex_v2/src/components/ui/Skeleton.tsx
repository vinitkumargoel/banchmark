// file: src/components/ui/Skeleton.tsx
import clsx from "clsx";

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

export function Skeleton({ className, width, height }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={clsx(
        "animate-pulse rounded-[var(--radius-chip)] bg-bg-surface-2",
        className
      )}
      style={{ width, height }}
    >
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function SkeletonLine({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={clsx("animate-pulse rounded-[var(--radius-chip)] bg-bg-surface-2", "w-full", className)}
      style={{ height: 14 }}
    >
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function SkeletonCard({
  rows = 3,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={clsx("rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface p-4 space-y-3", className)}
    >
      <SkeletonLine className="!w-1/3" />
      {Array.from({ length: rows }).map((_, i) => {
        const isLast = i === rows - 1;
        return isLast ? (
          <SkeletonLine key={i} className="!w-2/3" />
        ) : (
          <SkeletonLine key={i} />
        );
      })}
      <span className="sr-only">Loading…</span>
    </div>
  );
}
