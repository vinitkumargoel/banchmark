// file: src/components/ui/DataTable.tsx
import { useState, type ReactNode, type MouseEvent } from "react";
import clsx from "clsx";
import {
  ArrowUpDown, ArrowUp, ArrowDown, Columns3,
} from "lucide-react";
import { Checkbox } from "./Checkbox";
import { Popover } from "./Popover";
import { Pagination } from "./Pagination";

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  width?: string;
  cell: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  selectedIds: Set<string>;
  onSelectionChange: (ids: Set<string>) => void;
  sortField?: string;
  sortDir?: "asc" | "desc";
  onSort?: (field: string) => void;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  emptyMessage?: string;
  className?: string;
  lastClickedIndex?: number | undefined;
  onLastClickedIndexChange?: (index: number) => void;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  selectedIds,
  onSelectionChange,
  sortField,
  sortDir,
  onSort,
  page = 1,
  totalPages = 1,
  onPageChange,
  emptyMessage = "No items found",
  className,
  lastClickedIndex,
  onLastClickedIndexChange,
}: DataTableProps<T>) {
  const [visibleCols, setVisibleCols] = useState<Set<string>>(
    new Set(columns.map((c) => c.key))
  );

  const allSelected =
    data.length > 0 && data.every((row) => selectedIds.has(keyExtractor(row)));
  const someSelected =
    data.some((row) => selectedIds.has(keyExtractor(row))) && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(data.map(keyExtractor)));
    }
  };

  const toggleRow = (id: string, index: number, e: MouseEvent) => {
    const next = new Set(selectedIds);
    if (e.shiftKey && lastClickedIndex !== undefined) {
      const start = Math.min(lastClickedIndex, index);
      const end = Math.max(lastClickedIndex, index);
      for (let i = start; i <= end; i++) {
        const row = data[i];
        if (row) next.add(keyExtractor(row));
      }
    } else if (e.metaKey || e.ctrlKey) {
      if (next.has(id)) next.delete(id);
      else next.add(id);
    } else {
      if (next.has(id)) next.delete(id);
      else next.add(id);
    }
    onSelectionChange(next);
    onLastClickedIndexChange?.(index);
  };

  const sortIcon = (colKey: string) => {
    if (sortField !== colKey)
      return <ArrowUpDown className="h-3 w-3 text-text-tertiary" />;
    if (sortDir === "asc")
      return <ArrowUp className="h-3 w-3 text-accent" />;
    return <ArrowDown className="h-3 w-3 text-accent" />;
  };

  const visibleColumns = columns.filter((c) => visibleCols.has(c.key));

  return (
    <div className={clsx("w-full", className)}>
      <div className="overflow-x-auto">
        <table role="table" className="w-full">
          <thead>
            <tr role="row" className="border-b border-border-subtle">
              <th className="sticky left-0 bg-bg-surface px-2 py-2 w-10">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={toggleAll}
                  aria-label="Select all"
                />
              </th>
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  role="columnheader"
                  aria-sort={sortField === col.key ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                  className={clsx(
                    "px-3 py-2 text-left text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary",
                    col.sortable && "cursor-pointer select-none hover:text-text-secondary"
                  )}
                  style={{ width: col.width }}
                  onClick={() => col.sortable && onSort?.(col.key)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortIcon(col.key)}
                  </span>
                </th>
              ))}
              <th className="w-10 px-2">
                <Popover
                  align="right"
                  trigger={
                    <button className="p-1 text-text-tertiary hover:text-text-secondary rounded" aria-label="Column visibility">
                      <Columns3 className="h-3.5 w-3.5" />
                    </button>
                  }
                >
                  <div className="p-2 min-w-[180px]">
                    <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-text-tertiary px-2 py-1">
                      Columns
                    </div>
                    {columns.map((col) => (
                      <label
                        key={col.key}
                        className="flex items-center gap-2 px-2 py-1.5 text-[13px] text-text-primary hover:bg-bg-surface-2 rounded cursor-pointer"
                      >
                        <Checkbox checked={visibleCols.has(col.key)} onChange={() => { const n = new Set(visibleCols); n.has(col.key) ? n.delete(col.key) : n.add(col.key); setVisibleCols(n); }} />
                        {col.header}
                      </label>
                    ))}
                  </div>
                </Popover>
              </th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length + 2}
                  className="py-12 text-center text-[13px] text-text-tertiary"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, i) => {
                const id = keyExtractor(row);
                return (
                  <tr
                    key={id}
                    role="row"
                    className={clsx("border-b border-border-subtle transition-colors hover:bg-bg-surface-2", selectedIds.has(id) && "bg-[var(--info-bg)]")}
                    style={{ height: "var(--density-table-row)" }}
                  >
                    <td className="sticky left-0 bg-inherit px-2">
                      <Checkbox
                        checked={selectedIds.has(id)}
                        onChange={() => toggleRow(id, i, { shiftKey: false, metaKey: false, ctrlKey: false } as MouseEvent)}
                        aria-label={`Select ${id}`}
                      />
                    </td>
                    {visibleColumns.map((col) => (
                      <td
                        key={col.key}
                        role="cell"
                        className="px-3 text-[13px] text-text-primary"
                      >
                        {col.cell(row)}
                      </td>
                    ))}
                    <td />
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && onPageChange && (
        <div className="flex justify-end px-4 py-2 border-t border-border-subtle">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}
