// file: src/components/ui/Avatar.tsx
import clsx from "clsx";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const avatarColors = [
  { bg: "#e0e7ff", fg: "#4338ca" },
  { bg: "#fce7f3", fg: "#be185d" },
  { bg: "#d1fae5", fg: "#047857" },
  { bg: "#fef3c7", fg: "#b45309" },
  { bg: "#dbeafe", fg: "#1d4ed8" },
  { bg: "#ede9fe", fg: "#6d28d9" },
  { bg: "#fee2e2", fg: "#b91c1c" },
  { bg: "#ccfbf1", fg: "#0f766e" },
];

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1 && parts[0]) return parts[0].charAt(0).toUpperCase();
  const first = parts[0]?.charAt(0) ?? "";
  const last = parts[parts.length - 1]?.charAt(0) ?? "";
  return (first + last).toUpperCase();
}

const sizeMap = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-10 w-10 text-sm",
};

export function Avatar({ name, size = "md", className }: AvatarProps) {
  const colorIndex = hashName(name) % avatarColors.length;
  const color = avatarColors[colorIndex]!;

  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center rounded-full font-medium flex-shrink-0",
        sizeMap[size],
        className
      )}
      style={{ backgroundColor: color.bg, color: color.fg }}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}