import type { ReactNode, ChangeEvent } from "react";
import { useRef, useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { clsx } from "clsx";
import { IconButton } from "./IconButton";

interface ActiveFilter {
  id: string;
  label: string;
  value: string;
  onRemove: () => void;
}

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  filters?: ReactNode;
  activeFilters?: ActiveFilter[];
  viewToggle?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function FilterBar({
  search,
  onSearchChange,
  placeholder = "Search...",
  filters,
  activeFilters = [],
  viewToggle,
  actions,
  className,
}: FilterBarProps) {
  const [inputValue, setInputValue] = useState(search);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setInputValue(search);
  }, [search]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setInputValue(val);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onSearchChange(val), 150);
  }

  function handleClear() {
    setInputValue("");
    onSearchChange("");
  }

  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <div className="flex items-center gap-2 flex-wrap">
        {/* Search */}
        <div className="relative flex items-center min-w-[200px]">
          <Search
            size={14}
            className="absolute left-2.5 text-[var(--text-tertiary)] pointer-events-none"
          />
          <input
            type="search"
            value={inputValue}
            onChange={handleChange}
            placeholder={placeholder}
            className={clsx(
              "h-8 w-full pl-8 pr-8 text-sm bg-[var(--bg-surface)] border border-[var(--border)]",
              "rounded-[6px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]",
              "hover:border-[var(--border-strong)] focus:outline-2 focus:outline-[var(--focus-ring)]",
              "focus:outline-offset-0 focus:border-transparent"
            )}
            aria-label={placeholder}
          />
          {inputValue && (
            <IconButton
              aria-label="Clear search"
              size="sm"
              className="absolute right-1"
              onClick={handleClear}
            >
              <X size={12} />
            </IconButton>
          )}
        </div>

        {filters}

        <div className="ml-auto flex items-center gap-2">
          {viewToggle}
          {actions}
        </div>
      </div>

      {/* Active filter chips */}
      {activeFilters.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap">
          {activeFilters.map((filter) => (
            <span
              key={filter.id}
              className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 rounded-[4px]"
            >
              <span className="text-[var(--text-tertiary)]">{filter.label}:</span>
              {filter.value}
              <button
                onClick={filter.onRemove}
                aria-label={`Remove ${filter.label} filter`}
                className="hover:text-[var(--danger-fg)] transition-colors"
              >
                <X size={10} />
              </button>
            </span>
          ))}
          {activeFilters.length > 1 && (
            <button
              onClick={() => activeFilters.forEach((f) => f.onRemove())}
              className="text-xs text-[var(--text-tertiary)] hover:text-[var(--danger-fg)] transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
