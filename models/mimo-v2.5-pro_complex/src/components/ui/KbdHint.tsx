import clsx from "clsx";

interface KbdHintProps {
  keys: string[];
  className?: string;
}

export function KbdHint({ keys, className }: KbdHintProps) {
  return (
    <span className={clsx("inline-flex items-center gap-0.5", className)}>
      {keys.map((key, i) => (
        <kbd
          key={i}
          className={clsx(
            "inline-flex items-center justify-center min-w-[20px] h-5 px-1",
            "text-[10px] font-mono font-medium",
            "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]",
            "border border-[var(--border)] rounded-[3px]"
          )}
        >
          {key}
        </kbd>
      ))}
    </span>
  );
}
