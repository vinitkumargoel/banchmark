import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>): JSX.Element {
  return <div className={cn("rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]", className)} {...props} />;
}
