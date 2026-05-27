import clsx from "clsx";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx("rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-[var(--card-padding)]", className)} {...props} />;
}
