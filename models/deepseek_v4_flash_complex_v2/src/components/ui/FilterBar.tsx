/* file: src/components/ui/FilterBar.tsx */

import { X } from 'lucide-react';
import { Input } from './Input.tsx';
import clsx from 'clsx';

export interface FilterConfig {
  key: string;
  label: string;
  type: 'search' | 'multi-select' | 'select' | 'range';
  options?: { value: string; label: string }[];
}

interface FilterBarProps {
  filters: FilterConfig[];
  values: Record<string, string | string[]>;
  onChange: (key: string, value: string | string[]) => void;
  onClear: () => void;
  searchPlaceholder?: string;
}

export function FilterBar({ filters, values, onChange, onClear, searchPlaceholder = 'Search…' }: FilterBarProps) {
  const hasActiveFilters = Object.values(values).some((v) => (Array.isArray(v) ? v.length > 0 : v !== ''));

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {filters.map((filter) => {
        if (filter.type === 'search') {
          const val = (values[filter.key] as string) || '';
          return (
            <div key={filter.key} className="relative">
              <Input
                placeholder={searchPlaceholder}
                value={val}
                onChange={(e) => onChange(filter.key, e.target.value)}
                className="w-[200px]"
              />
              {val && (
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  onClick={() => onChange(filter.key, '')}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          );
        }

        if (filter.type === 'select') {
          const val = (values[filter.key] as string) || '';
          return (
            <select
              key={filter.key}
              value={val}
              onChange={(e) => onChange(filter.key, e.target.value)}
              className="h-8 px-2.5 text-[12px] bg-[var(--bg-surface)] border border-[var(--border)] radius-input text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="">{filter.label}</option>
              {filter.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          );
        }

        if (filter.type === 'multi-select') {
          const val = (values[filter.key] as string[]) || [];
          return (
            <div key={filter.key} className="flex items-center gap-1">
              {filter.options?.map((opt) => {
                const active = val.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    onClick={() => {
                      const next = active ? val.filter((v) => v !== opt.value) : [...val, opt.value];
                      onChange(filter.key, next);
                    }}
                    className={clsx(
                      'h-7 px-2 text-[11px] font-medium radius-input border transition-colors',
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]',
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          );
        }

        return null;
      })}

      {hasActiveFilters && (
        <button onClick={onClear} className="text-[11px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] underline">
          Clear all
        </button>
      )}
    </div>
  );
}