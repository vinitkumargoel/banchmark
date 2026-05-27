import { useState, useRef, useEffect, type ReactNode } from 'react';
import clsx from 'clsx';

interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  divider?: boolean;
}

interface MenuProps {
  trigger: ReactNode;
  items: MenuItem[];
  onSelect: (id: string) => void;
  align?: 'start' | 'end';
  className?: string;
}

export function Menu({ trigger, items, onSelect, align = 'end', className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const visibleItems = items.filter((item) => !item.divider);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % visibleItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = visibleItems[activeIndex];
      if (item && !item.disabled) {
        onSelect(item.id);
        setOpen(false);
      }
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      menuRef.current?.focus();
    }
  }, [open]);

  const alignClasses: Record<NonNullable<MenuProps['align']>, string> = {
    start: 'left-0',
    end: 'right-0',
  };

  let visibleIdx = 0;

  return (
    <div ref={ref} className={clsx('relative inline-flex', className)}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          className={clsx(
            'absolute z-50 mt-1 min-w-[180px] rounded-lg border border-[var(--border-subtle)]',
            'bg-[var(--bg-surface)] p-1',
            'shadow-[var(--shadow-overlay)]',
            alignClasses[align],
          )}
        >
          {items.map((item) => {
            if (item.divider) {
              return <div key={item.id} className="my-1 border-t border-[var(--border-subtle)]" />;
            }
            const idx = visibleIdx++;
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  if (!item.disabled) {
                    onSelect(item.id);
                    setOpen(false);
                  }
                }}
                className={clsx(
                  'flex w-full items-center gap-2 rounded-[4px] px-2 py-1.5 text-[13px]',
                  'text-left transition-colors',
                  item.disabled
                    ? 'text-[var(--text-disabled)] cursor-not-allowed'
                    : isActive
                      ? 'bg-[var(--bg-surface-2)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
                )}
              >
                {item.icon && <span className="shrink-0">{item.icon}</span>}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
