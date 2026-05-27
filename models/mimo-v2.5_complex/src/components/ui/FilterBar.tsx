import { Search, X } from 'lucide-react';
import { Badge } from './Badge';

interface Filter {
  id: string;
  label: string;
  value: string;
}

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters: Filter[];
  onFilterRemove: (filterId: string) => void;
  onClearAll?: () => void;
  children?: React.ReactNode;
}

export function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search…',
  filters,
  onFilterRemove,
  onClearAll,
  children,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-tertiary)]" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-8 w-full rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] pl-8 pr-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--focus-ring)] focus:ring-2 focus:ring-[var(--focus-ring)]/20"
          />
        </div>
        {children}
      </div>
      {filters.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap">
          {filters.map((f) => (
            <Badge key={f.id} variant="default" className="gap-1">
              {f.label}: {f.value}
              <button
                onClick={() => onFilterRemove(f.id)}
                className="ml-0.5 hover:text-[var(--text-primary)]"
                aria-label={`Remove filter ${f.label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          {filters.length > 1 && onClearAll && (
            <button
              onClick={onClearAll}
              className="text-[11px] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] underline"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
