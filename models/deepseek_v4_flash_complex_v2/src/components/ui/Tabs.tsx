/* file: src/components/ui/Tabs.tsx */

import { type HTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ tabs, activeTab, onTabChange, className, ...props }, ref) => (
    <div ref={ref} className={clsx('flex border-b border-[var(--border-subtle)]', className)} {...props}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={clsx(
            'relative px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap',
            activeTab === tab.id
              ? 'text-[var(--text-primary)]'
              : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]',
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="ml-1.5 text-[11px] text-[var(--text-tertiary)]">{tab.count}</span>
          )}
          {activeTab === tab.id && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent)]" />
          )}
        </button>
      ))}
    </div>
  ),
);
Tabs.displayName = 'Tabs';