import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode };

export function IconButton({ label, children, className, ...props }: Props) {
  return (
    <button
      aria-label={label}
      className={clsx("inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]", className)}
      {...props}
    >
      {children}
    </button>
  );
}
