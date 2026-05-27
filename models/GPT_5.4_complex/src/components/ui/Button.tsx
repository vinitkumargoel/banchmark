import { forwardRef } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "primary" | "secondary" | "ghost" | "danger";
}

const tones = {
  primary: "bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]",
  secondary: "surface text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]",
  ghost: "border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]",
  danger: "bg-[var(--danger-fg)] text-white hover:opacity-90",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, tone = "primary", type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "focus-ring inline-flex h-9 items-center justify-center gap-2 rounded-[var(--radius-control)] px-3 text-sm font-medium transition-colors",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
});
