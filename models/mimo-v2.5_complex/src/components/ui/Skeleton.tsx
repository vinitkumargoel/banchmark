import clsx from 'clsx';

interface SkeletonProps {
  className?: string;
  count?: number;
}

export function Skeleton({ className, count = 1 }: SkeletonProps) {
  return (
    <>
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={clsx(
            'animate-pulse rounded-[6px] bg-[var(--bg-surface-2)]',
            className,
          )}
        />
      ))}
    </>
  );
}
