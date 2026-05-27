// file: src/components/ui/FilterBar.tsx
import { type ReactNode } from "react";
import { ListFilter, Search, X } from "lucide-react";
import { Input } from "./Input";
import { Popover } from "./Popover";
import { Checkbox } from "./Checkbox";
import { cn } from "@/lib/cn";

interface FilterBarProps {
  search: string;
  onSearch: (value: string) => void;
  searchPlaceholder?: string;
  children?: ReactNode;
  right?: ReactNode;
  onClear?: () => void;
  active?: boolean;
}

export function FilterBar({ search, onSearch, searchPlaceholder = "Search…", children, right, onClear, active }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="w-full sm:w-64">
        <Input leftIcon={<Search className="size-3.5" />} value={search} onChange={(e) => onSearch(e.target.value)} placeholder={searchPlaceholder} aria-label="Search" />
      </div>
      {children}
      {active && onClear && (
        <button type="button" onClick={onClear} className="inline-flex h-8 items-center gap-1 rounded-control px-2 text-[12px] font-medium text-secondary hover:text-primary">
          <X className="size-3.5" aria-hidden /> Clear
        </button>
      )}
      {right && <div className="ml-auto flex items-center gap-2">{right}</div>}
    </div>
  );
}

export interface FilterOption {
  value: string;
  label: string;
}

interface FilterSelectProps {
  label: string;
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export function FilterSelect({ label, options, selected, onChange }: FilterSelectProps) {
  const toggle = (value: string) =>
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
  const count = selected.length;
  return (
    <Popover
      placement="bottom-start"
      anchor={
        <button
          type="button"
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-control border px-2.5 text-[13px] font-medium transition-colors",
            count > 0 ? "border-strong bg-surface-2 text-primary" : "border-default bg-surface text-secondary hover:bg-surface-2",
          )}
        >
          <ListFilter className="size-3.5" aria-hidden />
          {label}
          {count > 0 && <span className="tnum rounded-chip bg-accent px-1 text-[11px] text-accent-fg">{count}</span>}
        </button>
      }
    >
      <div className="max-h-72 w-52 overflow-y-auto p-1">
        {options.map((o) => (
          <Checkbox key={o.value} checked={selected.includes(o.value)} onChange={() => toggle(o.value)} label={o.label} className="w-full px-1.5 py-1.5" />
        ))}
        {count > 0 && (
          <button type="button" onClick={() => onChange([])} className="mt-1 w-full rounded-control px-1.5 py-1 text-left text-[12px] text-secondary hover:bg-surface-2">
            Clear {label.toLowerCase()}
          </button>
        )}
      </div>
    </Popover>
  );
}
