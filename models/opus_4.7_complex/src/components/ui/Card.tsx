// file: src/components/ui/Card.tsx
import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Apply the density-aware card padding (12px compact / 16px comfortable). */
  padded?: boolean;
}

export function Card({ padded = false, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-subtle bg-surface",
        padded && "p-[var(--card-pad)]",
        className,
      )}
      {...rest}
    />
  );
}

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center justify-between gap-3 border-b border-subtle px-4 py-3", className)}
      {...rest}
    />
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn("text-sm font-semibold text-primary", className)}>{children}</h3>;
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...rest} />;
}
