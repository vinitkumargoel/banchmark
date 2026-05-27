// file: src/components/ui/KbdHint.tsx
import { Fragment } from "react";
import { cn } from "@/lib/cn";

interface KbdHintProps {
  /** Key tokens, e.g. ["⌘", "K"] or ["g", "c"]. */
  keys: string[];
  /** Render with a "then" separator between keys (key sequences like g c). */
  sequence?: boolean;
  className?: string;
}

export function KbdHint({ keys, sequence = false, className }: KbdHintProps) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {keys.map((k, i) => (
        <Fragment key={`${k}-${i}`}>
          {sequence && i > 0 && <span className="px-0.5 text-[10px] text-tertiary">then</span>}
          <kbd className="inline-grid h-[18px] min-w-[18px] place-items-center rounded border border-subtle bg-surface-2 px-1 font-sans text-[11px] font-medium text-secondary">
            {k}
          </kbd>
        </Fragment>
      ))}
    </span>
  );
}
