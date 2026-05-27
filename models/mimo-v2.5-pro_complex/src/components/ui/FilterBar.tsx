import { type ReactNode } from "react";
import clsx from "clsx";
import { Search, X } from "lucide-react";


interface FilterChip {
  id: string;
  label: string;
  active: boolean;
}

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: FilterChip[];
  onFilterToggle?: (filterId: string) => void;
  children?: ReactNode;
  className?: string;
}

export function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search…",
  filters,
  onFilterToggle,
  children,
  className,
}: FilterBarProps) {
  return (
    <div className={clsx("flex flex-wrap items-center gap-2", className)}>
      <div className="relative flex-1 min-w-[200px] max-w-[320px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className={clsx(
            "w-full h-8 pl-9 pr-3 text-sm rounded-[var(--radius-input)]",
            "bg-[var(--bg-surface)] text-[var(--text-primary)]",
            "border border-[var(--border)] placeholder:text-[var(--text-tertiary)]",
            "focus:outline-2 focus:outline-offset-0 focus:outline-[var(--focus-ring)]"
          )}
        />
        {searchValue && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {filters?.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterToggle?.(filter.id)}
          className={clsx(
            "inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-[var(--radius-chip)]",
            "transition-colors duration-100",
            "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--focus-ring)]",
            filter.active
              ? "bg-[var(--accent)] text-[var(--accent-fg)]"
              : "bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
          )}
        >
          {filter.label}
          {filter.active && <X className="w-3 h-3" />}
        </button>
      ))}

      {children}
    </div>
  );
}
