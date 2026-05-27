import { cn } from "@/lib/cn";

export function StatusDot({ tone }: { tone: "success" | "warning" | "danger" | "info" }) {
  return (
    <span
      className={cn("inline-block size-2 rounded-full", {
        "bg-[var(--success-fg)]": tone === "success",
        "bg-[var(--warning-fg)]": tone === "warning",
        "bg-[var(--danger-fg)]": tone === "danger",
        "bg-[var(--info-fg)]": tone === "info",
      })}
    />
  );
}
