// file: src/components/ui/StatusDot.tsx
import clsx from "clsx";

type StatusDotColor = "success" | "warning" | "danger" | "info" | "neutral";

interface StatusDotProps {
  color?: StatusDotColor;
  className?: string;
}

const colorMap: Record<StatusDotColor, string> = {
  success: "bg-[var(--success-fg)]",
  warning: "bg-[var(--warning-fg)]",
  danger: "bg-[var(--danger-fg)]",
  info: "bg-[var(--info-fg)]",
  neutral: "bg-text-tertiary",
};

export function StatusDot({ color = "neutral", className }: StatusDotProps) {
  return (
    <span
      className={clsx(
        "inline-block h-2 w-2 rounded-full flex-shrink-0",
        colorMap[color],
        className
      )}
    />
  );
}
