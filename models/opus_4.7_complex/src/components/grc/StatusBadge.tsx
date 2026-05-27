// file: src/components/grc/StatusBadge.tsx
import { Badge, StatusDot } from "@/components/ui";
import type { StatusMeta } from "@/lib/status";
import { cn } from "@/lib/cn";

/** Render a status as a badge from its meta (label + tones). */
export function StatusBadge({ meta }: { meta: StatusMeta }) {
  return (
    <Badge tone={meta.badge} leadingDot>
      {meta.label}
    </Badge>
  );
}

/** Render a status as a dot + label (compact, for tables). */
export function StatusDotLabel({ meta, className }: { meta: StatusMeta; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] text-secondary", className)}>
      <StatusDot tone={meta.dot} />
      {meta.label}
    </span>
  );
}
