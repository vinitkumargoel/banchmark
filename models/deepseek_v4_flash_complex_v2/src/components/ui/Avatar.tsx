/* file: src/components/ui/Avatar.tsx */

import { type HTMLAttributes, forwardRef, useMemo } from 'react';
import clsx from 'clsx';

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

const AVATAR_COLORS = [
  '#4f46e5', '#7c3aed', '#2563eb', '#0891b2',
  '#059669', '#65a30d', '#ca8a04', '#ea580c',
  '#dc2626', '#db2777', '#9333ea', '#0d9488',
];

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0]![0]! + parts[parts.length - 1]![0]!).toUpperCase();
  }
  return (parts[0]?.[0] ?? '?').toUpperCase();
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ name, src, size = 'md', className, ...props }, ref) => {
    const color = useMemo(() => AVATAR_COLORS[hashName(name) % AVATAR_COLORS.length], [name]);
    const initials = useMemo(() => getInitials(name), [name]);

    const sizeClasses = {
      sm: 'w-6 h-6 text-[10px]',
      md: 'w-8 h-8 text-[12px]',
      lg: 'w-10 h-10 text-[14px]',
    };

    if (src) {
      return (
        <div
          ref={ref}
          className={clsx('inline-flex items-center justify-center rounded-full overflow-hidden flex-shrink-0', sizeClasses[size], className)}
          {...props}
        >
          <img src={src} alt={name} className="w-full h-full object-cover" />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={clsx('inline-flex items-center justify-center rounded-full font-medium text-white flex-shrink-0', sizeClasses[size], className)}
        style={{ backgroundColor: color }}
        aria-label={name}
        {...props}
      >
        {initials}
      </div>
    );
  },
);
Avatar.displayName = 'Avatar';