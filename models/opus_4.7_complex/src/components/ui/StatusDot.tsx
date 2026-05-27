// file: src/components/ui/StatusDot.tsx
import { cn } from "@/lib/cn";

export type DotTone = "neutral" | "success" | "warning" | "danger" | "info" | "muted";

const TONE: Record<DotTone, string> = {
  neutral: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  muted: "bg-tertiary",
};

interface StatusDotProps {
  tone?: DotTone;
  pulse?: boolean;
  className?: string;
}

export function StatusDot({ tone = "neutral", pulse = false, className }: StatusDotProps) {
  return (
    <span className={cn("relative inline-flex size-2 shrink-0", className)} aria-hidden>
      {pulse && (
        <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", TONE[tone])} />
      )}
      <span className={cn("relative inline-flex size-2 rounded-full", TONE[tone])} />
    </span>
  );
}
