import type { ReactNode } from "react";
import { clsx } from "clsx";

interface KbdHintProps {
  keys: string | string[];
  className?: string;
}

export function KbdHint({ keys, className }: KbdHintProps) {
  const keyList = Array.isArray(keys) ? keys : [keys];

  return (
    <span className={clsx("inline-flex items-center gap-0.5", className)}>
      {keyList.map((k, i) => (
        <kbd
          key={i}
          className="inline-flex items-center justify-center px-1.5 py-px text-[10px] font-mono font-medium rounded-[3px] bg-[var(--bg-surface-2)] border border-[var(--border)] text-[var(--text-tertiary)] select-none"
        >
          {k === "meta" ? "⌘" : k === "shift" ? "⇧" : k === "alt" ? "⌥" : k === "ctrl" ? "⌃" : k}
        </kbd>
      ))}
    </span>
  );
}

interface KbdGroupProps {
  shortcut: string | ReactNode;
  description: string;
}

export function KbdGroup({ shortcut, description }: KbdGroupProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <span className="text-sm text-[var(--text-secondary)]">{description}</span>
      <span className="shrink-0">{typeof shortcut === "string" ? <KbdHint keys={shortcut} /> : shortcut}</span>
    </div>
  );
}
