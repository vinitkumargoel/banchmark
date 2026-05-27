import { clsx } from "clsx";

const COLORS = [
  "#0ea5e9", "#8b5cf6", "#06b6d4", "#10b981",
  "#f59e0b", "#ef4444", "#ec4899", "#14b8a6",
  "#6366f1", "#84cc16", "#f97316", "#a855f7",
];

function colorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash + (name.charCodeAt(i) ?? 0)) % COLORS.length;
  }
  return COLORS[hash] ?? COLORS[0] ?? "#0ea5e9";
}

interface AvatarProps {
  name: string;
  initials?: string | undefined;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  xs: "w-5 h-5 text-[9px]",
  sm: "w-6 h-6 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-10 h-10 text-sm",
};

export function Avatar({ name, initials, size = "md", className }: AvatarProps) {
  const color = colorFromName(name);
  const display = initials ?? name.split(" ").map((p) => p[0] ?? "").join("").slice(0, 2).toUpperCase();

  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center rounded-full font-semibold text-white shrink-0 select-none",
        sizeStyles[size],
        className
      )}
      style={{ backgroundColor: color }}
      aria-label={name}
      title={name}
    >
      {display}
    </span>
  );
}
