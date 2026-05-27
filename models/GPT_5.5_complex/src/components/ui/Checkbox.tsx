import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

export function Checkbox({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="checkbox" className={clsx("h-4 w-4 rounded border-[var(--border)] accent-[var(--accent)]", className)} {...props} />;
}
