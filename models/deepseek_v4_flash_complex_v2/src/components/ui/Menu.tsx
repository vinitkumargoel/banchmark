/* file: src/components/ui/Menu.tsx */

import { type ReactNode, useRef, useEffect, useState } from 'react';
import clsx from 'clsx';

interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  onClick: () => void;
}

interface MenuProps {
  items: MenuItem[];
  trigger: ReactNode;
  align?: 'start' | 'end';
  className?: string;
}

export function Menu({ items, trigger, align = 'end', className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      setActiveIndex(0);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const enabled = items.filter((i) => !i.disabled);
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % enabled.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + enabled.length) % enabled.length);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (activeIndex >= 0 && enabled[activeIndex]) {
          enabled[activeIndex]!.onClick();
          setOpen(false);
        }
        break;
      case 'Escape':
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={ref} className="relative inline-flex" onKeyDown={handleKeyDown}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <div
          role="menu"
          className={clsx(
            'absolute z-50 min-w-[180px] bg-[var(--bg-surface)] border border-[var(--border)] radius-card shadow-overlay py-1',
            align === 'end' ? 'right-0' : 'left-0',
            'top-full mt-1',
            className,
          )}
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              role="menuitem"
              disabled={item.disabled}
              onClick={() => { item.onClick(); setOpen(false); }}
              className={clsx(
                'w-full flex items-center gap-2 px-3 py-1.5 text-[13px] text-left transition-colors',
                i === activeIndex ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)]',
                item.disabled && 'opacity-50 cursor-not-allowed',
                'hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]',
              )}
            >
              {item.icon && <span className="w-4 h-4 flex items-center">{item.icon}</span>}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}