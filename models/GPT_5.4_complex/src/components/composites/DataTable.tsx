import { ArrowDownWideNarrow, ArrowUpWideNarrow, Eye } from "lucide-react";
import { useMemo, useState } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { Menu } from "@/components/ui/Menu";
import { cn } from "@/lib/cn";

export interface DataColumn<T> {
  key: string;
  label: string;
  render: (item: T) => React.ReactNode;
  sortable?: boolean;
  sortValue?: (item: T) => string | number;
}

interface DataTableProps<T> {
  items: T[];
  columns: DataColumn<T>[];
  rowKey: (item: T) => string;
  onRowClick?: (item: T) => void;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onSort?: (key: string) => void;
  selectedIds?: string[];
  onSelectedIdsChange?: (ids: string[], itemId: string, shiftKey: boolean, metaKey: boolean) => void;
}

export function DataTable<T>({
  items,
  columns,
  rowKey,
  onRowClick,
  sortKey,
  sortDirection = "asc",
  onSort,
  selectedIds = [],
  onSelectedIdsChange,
}: DataTableProps<T>) {
  const [hidden, setHidden] = useState<string[]>([]);
  const visibleColumns = useMemo(
    () => columns.filter((column) => !hidden.includes(column.key)),
    [columns, hidden],
  );

  return (
    <div className="surface overflow-hidden rounded-[var(--radius-card)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2">
        <span className="label">Results</span>
        <Menu
          label="Toggle columns"
          items={columns.map((column) => ({
            label: `${hidden.includes(column.key) ? "Show" : "Hide"} ${column.label}`,
            onSelect: () =>
              setHidden((state) =>
                state.includes(column.key) ? state.filter((key) => key !== column.key) : [...state, column.key],
              ),
          }))}
        />
      </div>
      <div role="table" className="overflow-auto">
        <div role="row" className="grid min-w-[860px] grid-cols-[40px_repeat(8,minmax(0,1fr))] border-b border-[var(--border-subtle)] px-4 py-2 text-xs uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
          <div className="flex items-center">
            <Eye className="size-3.5" />
          </div>
          {visibleColumns.map((column) => (
            <button
              key={column.key}
              type="button"
              role="columnheader"
              aria-sort={sortKey === column.key ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
              className={cn("flex items-center gap-1 text-left", !column.sortable && "pointer-events-none")}
              onClick={() => column.sortable && onSort?.(column.key)}
            >
              {column.label}
              {sortKey === column.key ? (
                sortDirection === "asc" ? <ArrowUpWideNarrow className="size-3.5" /> : <ArrowDownWideNarrow className="size-3.5" />
              ) : null}
            </button>
          ))}
        </div>
        {items.map((item) => {
          const id = rowKey(item);
          const selected = selectedIds.includes(id);
          return (
            <div
              key={id}
              role="row"
              className="grid min-w-[860px] grid-cols-[40px_repeat(8,minmax(0,1fr))] border-b border-[var(--border-subtle)] px-4 py-2 text-sm hover:bg-[var(--bg-surface-2)]"
            >
              <div className="flex items-center">
                {onSelectedIdsChange ? (
                  <Checkbox
                    checked={selected}
                    onChange={() => onSelectedIdsChange(selectedIds, id, false, false)}
                  />
                ) : null}
              </div>
              {visibleColumns.map((column) => (
                <button
                  key={column.key}
                  type="button"
                  className="truncate px-1 text-left text-[var(--text-secondary)] first:text-[var(--text-primary)]"
                  onClick={() => onRowClick?.(item)}
                >
                  {column.render(item)}
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
