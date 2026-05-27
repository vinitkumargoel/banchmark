import clsx from "clsx";

type Props = { tone?: "success" | "warning" | "danger" | "info" | "neutral" };

export function StatusDot({ tone = "neutral" }: Props) {
  return (
    <span
      className={clsx(
        "inline-block h-2 w-2 rounded-sm",
        tone === "success" && "bg-[var(--success-fg)]",
        tone === "warning" && "bg-[var(--warning-fg)]",
        tone === "danger" && "bg-[var(--danger-fg)]",
        tone === "info" && "bg-[var(--info-fg)]",
        tone === "neutral" && "bg-[var(--text-tertiary)]"
      )}
    />
  );
}
