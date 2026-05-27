import { clsx } from "clsx";

interface SkeletonProps {
  className?: string;
  height?: number | string;
  width?: number | string;
  rounded?: boolean;
}

export function Skeleton({ className, height, width, rounded = false }: SkeletonProps) {
  return (
    <div
      className={clsx(
        "animate-skeleton",
        rounded ? "rounded-full" : "rounded-[4px]",
        className
      )}
      style={{ height, width }}
      aria-hidden="true"
    />
  );
}

export function SkeletonRow({ cols = 4 }: { cols?: number }) {
  return (
    <div className="flex items-center gap-4 px-4 py-3">
      {Array.from({ length: cols }).map((_, i) => (
        <Skeleton key={i} height={16} className={i === 0 ? "w-32" : "w-24 flex-1"} />
      ))}
    </div>
  );
}
