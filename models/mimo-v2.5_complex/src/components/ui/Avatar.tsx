import { useMemo } from 'react';
import clsx from 'clsx';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

const COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#06b6d4', '#f97316', '#6366f1',
  '#14b8a6', '#e11d48', '#84cc16', '#0ea5e9',
];

const sizeStyles: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-10 w-10 text-sm',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0]![0]!.toUpperCase();
  return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  const color = useMemo(() => COLORS[hashName(name) % COLORS.length]!, [name]);
  const initials = useMemo(() => getInitials(name), [name]);

  return (
    <span
      className={clsx(
        'inline-flex items-center justify-center rounded-full font-medium text-white shrink-0',
        sizeStyles[size],
        className,
      )}
      style={{ backgroundColor: color }}
      title={name}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
