import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./helpers";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  children: ReactNode;
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-[6px] px-3 text-sm font-medium transition",
        variant === "primary" && "bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]",
        variant === "secondary" &&
          "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]",
        variant === "ghost" && "text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]",
        variant === "danger" && "bg-[var(--danger-bg)] text-[var(--danger-fg)] hover:opacity-90",
        "focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-2",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
