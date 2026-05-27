import { avatarColor, initials } from "@/lib/avatar";

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 32 }: AvatarProps) {
  return (
    <span
      aria-label={name}
      className="inline-flex items-center justify-center rounded-full text-xs font-semibold text-white"
      style={{ background: avatarColor(name), width: size, height: size }}
    >
      {initials(name)}
    </span>
  );
}
