import { hashText } from "../../data/helpers";

const colors = ["#1e293b", "#0f766e", "#7c2d12", "#4338ca", "#86198f", "#166534", "#9f1239"];

type Props = { name: string; size?: "sm" | "md" };

export function Avatar({ name, size = "md" }: Props) {
  const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const color = colors[hashText(name) % colors.length] ?? colors[0];
  return (
    <span
      className={size === "sm" ? "inline-flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-semibold text-white" : "inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold text-white"}
      style={{ background: color }}
      title={name}
    >
      {initials}
    </span>
  );
}
