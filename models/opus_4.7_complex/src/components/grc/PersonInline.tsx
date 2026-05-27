// file: src/components/grc/PersonInline.tsx
import { Avatar } from "@/components/ui";
import type { Person } from "@/types/people";
import { cn } from "@/lib/cn";

interface PersonInlineProps {
  person: Person | undefined;
  size?: "xs" | "sm" | "md";
  hideName?: boolean;
  className?: string;
}

export function PersonInline({ person, size = "sm", hideName = false, className }: PersonInlineProps) {
  if (!person) return <span className="text-tertiary">—</span>;
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-1.5", className)}>
      <Avatar name={person.name} size={size} decorative />
      {!hideName && <span className="truncate text-[13px] text-secondary">{person.name}</span>}
    </span>
  );
}
