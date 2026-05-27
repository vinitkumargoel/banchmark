// file: src/components/ui/FilterBar.tsx
import { type ReactNode } from "react";
import clsx from "clsx";
import { X } from "lucide-react";
import { Input } from "./Input";
import { Badge } from "./Badge";

interface FilterChip {
  key: string;
  label: string;
  value: string;
}

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  chips: FilterChip[];
  onRemoveChip: (key: string) => void;
  actions?: ReactNode;
  className?: string;
}

export function FilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search…",
  chips,
  onRemoveChip,
  actions,
  className,
}: FilterBarProps) {
  return (
    <div
      className={clsx(
        "flex flex-col sm:flex-row items-start sm:items-center gap-2",
        className
      )}
    >
      <Input
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        className="w-full sm:max-w-[280px]"
        data-page-search
      />
      <div className="flex flex-wrap items-center gap-1.5 flex-1">
        {chips.map((chip) => (
          <Badge key={chip.key} variant="info" className="gap-1">
            {chip.label}: {chip.value}
            <button
              onClick={() => onRemoveChip(chip.key)}
              className="ml-0.5 hover:opacity-70"
              aria-label={`Remove ${chip.label} filter`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
    </div>
  );
}
