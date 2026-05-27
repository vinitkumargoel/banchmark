import { cn } from "./helpers";

interface StatusDotProps {
  tone: "success" | "warning" | "danger" | "info" | "neutral";
}

export function StatusDot({ tone }: StatusDotProps) {
  return (
    <span
      className={cn(
        "inline-block h-2.5 w-2.5 rounded-full",
        tone === "success" && "bg-[var(--success-fg)]",
        tone === "warning" && "bg-[var(--warning-fg)]",
        tone === "danger" && "bg-[var(--danger-fg)]",
        tone === "info" && "bg-[var(--info-fg)]",
        tone === "neutral" && "bg-[var(--text-tertiary)]"
      )}
    />
  );
}
