import type { HTMLAttributes } from "react";
import { hashString } from "@/lib/seed";
import { cn } from "@/lib/utils";

export function Avatar({ name, className, ...props }: HTMLAttributes<HTMLDivElement> & { name: string }): JSX.Element {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const hue = hashString(name) % 360;
  const background = `hsl(${hue} 18% ${document.documentElement.dataset.theme === "dark" ? 26 : 90}%)`;
  const color = document.documentElement.dataset.theme === "dark" ? "hsl(0 0% 95%)" : "hsl(222 18% 18%)";
  return <div aria-label={name} className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border)] text-xs font-semibold", className)} style={{ backgroundColor: background, color }} {...props}>{initials}</div>;
}
