// file: src/components/grc/FrameworkChips.tsx
import type { FrameworkKey } from "@/types/enums";
import { FRAMEWORK_LABEL } from "@/lib/frameworkMeta";
import { cn } from "@/lib/cn";

export function FrameworkChip({ framework, className }: { framework: FrameworkKey; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-chip border border-subtle bg-surface-2 px-1.5 py-0.5 text-[11px] font-medium text-secondary", className)}>
      {FRAMEWORK_LABEL[framework].short}
    </span>
  );
}

/** Deduped, capped chip stack of the frameworks a control maps to. */
export function FrameworkChips({ frameworks, max = 3 }: { frameworks: FrameworkKey[]; max?: number }) {
  const unique = Array.from(new Set(frameworks));
  const shown = unique.slice(0, max);
  const extra = unique.length - shown.length;
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {shown.map((f) => (
        <FrameworkChip key={f} framework={f} />
      ))}
      {extra > 0 && <span className="text-[11px] text-tertiary">+{extra}</span>}
    </span>
  );
}
