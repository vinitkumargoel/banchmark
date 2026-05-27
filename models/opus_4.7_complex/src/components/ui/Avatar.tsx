// file: src/components/ui/Avatar.tsx
import { deterministicColor, initials } from "@/lib/color";
import { cn } from "@/lib/cn";

type AvatarSize = "xs" | "sm" | "md" | "lg";

const SIZE: Record<AvatarSize, string> = {
  xs: "size-5 text-[9px]",
  sm: "size-6 text-[10px]",
  md: "size-8 text-[11px]",
  lg: "size-10 text-[13px]",
};

interface AvatarProps {
  name: string;
  size?: AvatarSize;
  className?: string;
  /** Render decoratively (e.g. inside a labelled row). */
  decorative?: boolean;
}

export function Avatar({ name, size = "md", className, decorative = false }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full font-semibold text-white ring-1 ring-black/5",
        SIZE[size],
        className,
      )}
      style={{ backgroundColor: deterministicColor(name) }}
      title={decorative ? undefined : name}
      aria-hidden={decorative}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
    >
      {initials(name)}
    </span>
  );
}
