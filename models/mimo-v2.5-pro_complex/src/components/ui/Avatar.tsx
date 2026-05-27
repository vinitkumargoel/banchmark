import clsx from "clsx";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "w-6 h-6 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-10 h-10 text-sm",
};

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  return Math.abs(hash);
}

const AVATAR_COLORS = [
  "#4f46e5", "#7c3aed", "#db2777", "#dc2626",
  "#ea580c", "#ca8a04", "#16a34a", "#0d9488",
  "#0284c7", "#2563eb", "#9333ea", "#c026d3",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "");
  }
  return (parts[0]?.[0] ?? "").toUpperCase();
}

export function Avatar({ name, size = "md", className }: AvatarProps) {
  const initials = getInitials(name).toUpperCase();
  const colorIndex = hashName(name) % AVATAR_COLORS.length;
  const bgColor = AVATAR_COLORS[colorIndex] ?? "#4f46e5";

  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center rounded-full font-medium text-white shrink-0 select-none",
        sizeMap[size],
        className
      )}
      style={{ backgroundColor: bgColor }}
      title={name}
      aria-label={name}
    >
      {initials}
    </span>
  );
}
