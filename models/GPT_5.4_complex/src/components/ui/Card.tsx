import { PropsWithChildren } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends PropsWithChildren {
  className?: string | undefined;
}

export function Card({ children, className }: CardProps) {
  return (
    <section
      className={cn(
        "surface rounded-[var(--radius-card)] p-[var(--card-padding)]",
        className,
      )}
    >
      {children}
    </section>
  );
}
