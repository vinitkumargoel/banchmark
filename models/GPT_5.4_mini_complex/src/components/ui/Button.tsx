import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
};

const tones = {
  primary: "bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]",
  secondary: "bg-[var(--bg-surface-2)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--border-strong)]",
  ghost: "bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]",
  danger: "bg-[var(--danger-bg)] text-[var(--danger-fg)] hover:opacity-90",
} as const;

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-4 text-sm",
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, tone = "primary", size = "md", type = "button", ...props },
  ref,
): JSX.Element {
  return <button ref={ref} type={type} className={cn("inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]", tones[tone], sizes[size], className)} {...props} />;
});

export const IconButton = forwardRef<HTMLButtonElement, ButtonProps & { "aria-label": string }>(function IconButton(props, ref): JSX.Element {
  return <Button ref={ref} {...props} className={cn("relative h-8 w-8 px-0", props.className)} />;
});
