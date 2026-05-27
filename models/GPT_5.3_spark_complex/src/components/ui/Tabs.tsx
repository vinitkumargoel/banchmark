import { type ReactNode } from 'react';

interface TabsProps {
  tabs: string[];
  value: string;
  onChange: (value: string) => void;
}

export function TabsBar({ tabs, value, onChange, children }: TabsProps & { children: ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={
              tab === value
                ? 'border-b border-[var(--accent)] pb-1 text-sm font-semibold'
                : 'text-[var(--text-secondary)]'
            }
          >
            {tab}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
