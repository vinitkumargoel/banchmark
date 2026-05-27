import { cn } from "./helpers";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function hue(name: string): number {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) % 360;
  }
  return hash;
}

interface AvatarProps {
  name: string;
  size?: "sm" | "md";
}

export function Avatar({ name, size = "md" }: AvatarProps) {
  const h = hue(name);
  return (
    <span
      title={name}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium text-white",
        size === "sm" ? "h-6 w-6 text-[10px]" : "h-8 w-8 text-xs"
      )}
      style={{ backgroundColor: `hsl(${h} 56% 42%)` }}
    >
      {initials(name)}
    </span>
  );
}
