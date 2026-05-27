import clsx from "clsx";

export function Skeleton({ className = "h-24" }: { className?: string }) {
  return <div aria-label="Loading" className={clsx("animate-pulse rounded-md bg-[var(--bg-surface-2)]", className)}><span className="sr-only">Loading...</span></div>;
}
