import { cn } from "./helpers";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("animate-pulse rounded-[6px] bg-[var(--bg-surface-2)]", className)} />;
}
