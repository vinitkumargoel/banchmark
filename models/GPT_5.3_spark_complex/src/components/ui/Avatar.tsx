import { useMemo } from 'react';

function hashName(name: string): string {
  let total = 0;
  for (let i = 0; i < name.length; i++) {
    total = (total + name.charCodeAt(i) * (i + 1)) % 360;
  }
  return `hsl(${total}, 68%, 54%)`;
}

function initials(name: string): string {
  const parts = name.split(' ');
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 28 }: AvatarProps) {
  const color = useMemo(() => hashName(name), [name]);
  return (
    <span
      aria-label={name}
      style={{
        width: size,
        height: size,
        background: color,
      }}
      className="inline-flex shrink-0 items-center justify-center rounded-full text-[11px] text-white"
    >
      {initials(name)}
    </span>
  );
}
