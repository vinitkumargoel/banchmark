// file: src/components/ui/KbdHint.tsx
import clsx from "clsx";

type KbdSize = "sm" | "md";

interface KbdHintProps {
  keys: string[];
  size?: KbdSize;
  className?: string;
}

export function KbdHint({ keys, size = "sm", className }: KbdHintProps) {
  return (
    <kbd
      className={clsx(
        "inline-flex items-center gap-0.5 font-mono font-medium text-text-tertiary bg-bg-surface-2 rounded-[var(--radius-chip)] border border-border-subtle",
        size === "sm" && "px-1 py-px text-[10px]",
        size === "md" && "px-1.5 py-0.5 text-[11px]",
        className
      )}
    >
      {keys.map((key, i) => (
        <span key={i} className="inline-flex">
          {key}
          {i < keys.length - 1 && <span className="mx-px opacity-40">+</span>}
        </span>
      ))}
    </kbd>
  );
}
