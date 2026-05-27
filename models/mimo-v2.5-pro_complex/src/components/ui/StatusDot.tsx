import clsx from "clsx";

type StatusColor = "success" | "warning" | "danger" | "info" | "default";

interface StatusDotProps {
  color?: StatusColor;
  className?: string;
}

const colorStyles: Record<StatusColor, string> = {
  success: "bg-[var(--success-fg)]",
  warning: "bg-[var(--warning-fg)]",
  danger: "bg-[var(--danger-fg)]",
  info: "bg-[var(--info-fg)]",
  default: "bg-[var(--text-tertiary)]",
};

export function StatusDot({ color = "default", className }: StatusDotProps) {
  return (
    <span
      className={clsx(
        "inline-block w-2 h-2 rounded-full shrink-0",
        colorStyles[color],
        className
      )}
      aria-hidden="true"
    />
  );
}
