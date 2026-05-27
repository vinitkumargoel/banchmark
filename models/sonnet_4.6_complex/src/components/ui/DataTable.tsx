import type { ReactNode } from "react";
import { useState, useCallback } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import { clsx } from "clsx";
import { Checkbox } from "./Checkbox";
import { useUiStore } from "../../stores/uiStore";

export interface Column<T> {
  id: string;
  header: ReactNode;
  cell: (row: T, index: number) => ReactNode;
  sortable?: boolean;
  width?: string;
  className?: string;
  hidden?: boolean;
}

export type SortDirection = "asc" | "desc";

export interface SortState {
  column: string;
  direction: SortDirection;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  rows: T[];
  sort?: SortState;
  onSort?: (column: string, direction: SortDirection) => void;
  selectedIds?: Set<string>;
  onSelectChange?: (ids: Set<string>) => void;
  bulkActions?: ReactNode;
  emptyState?: ReactNode;
  loading?: boolean;
  rowClassName?: (row: T) => string;
  onRowClick?: (row: T) => void;
  stickyHeader?: boolean;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  sort,
  onSort,
  selectedIds,
  onSelectChange,
  bulkActions,
  emptyState,
  loading = false,
  rowClassName,
  onRowClick,
  stickyHeader = false,
}: DataTableProps<T>) {
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(null);
  const { density } = useUiStore();
  const rowHeight = density === "compact" ? "h-8" : "h-11";

  const visibleColumns = columns.filter((c) => !c.hidden);
  const selectable = selectedIds !== undefined && onSelectChange !== undefined;
  const allSelected = selectable && rows.length > 0 && rows.every((r) => selectedIds.has(r.id));
  const someSelected = selectable && rows.some((r) => selectedIds.has(r.id));

  function handleSort(colId: string) {
    if (!onSort) return;
    if (sort?.column === colId) {
      onSort(colId, sort.direction === "asc" ? "desc" : "asc");
    } else {
      onSort(colId, "asc");
    }
  }

  function handleSelectAll() {
    if (!onSelectChange) return;
    if (allSelected) {
      onSelectChange(new Set());
    } else {
      onSelectChange(new Set(rows.map((r) => r.id)));
    }
  }

  const handleRowSelect = useCallback(
    (row: T, index: number, e: React.MouseEvent) => {
      if (!onSelectChange || !selectedIds) return;
      const next = new Set(selectedIds);

      if (e.shiftKey && lastSelectedIndex !== null) {
        const lo = Math.min(lastSelectedIndex, index);
        const hi = Math.max(lastSelectedIndex, index);
        for (let i = lo; i <= hi; i++) {
          const r = rows[i];
          if (r) next.add(r.id);
        }
      } else if (e.metaKey || e.ctrlKey) {
        if (next.has(row.id)) next.delete(row.id);
        else next.add(row.id);
      } else {
        if (next.has(row.id) && next.size === 1) {
          next.clear();
        } else {
          next.clear();
          next.add(row.id);
        }
      }

      setLastSelectedIndex(index);
      onSelectChange(next);
    },
    [lastSelectedIndex, onSelectChange, rows, selectedIds]
  );

  return (
    <div className="flex flex-col">
      {selectable && selectedIds.size > 0 && bulkActions && (
        <div className="flex items-center gap-3 px-4 py-2 bg-[var(--info-bg)] border-b border-[var(--border-subtle)] text-sm">
          <span className="text-[var(--info-fg)] font-medium">{selectedIds.size} selected</span>
          {bulkActions}
        </div>
      )}

      <div className="overflow-x-auto">
        <table role="table" className="w-full text-sm">
          <thead>
            <tr role="row" className={clsx(stickyHeader && "sticky top-0 z-10")}>
              {selectable && (
                <th role="columnheader" className="w-10 px-4 py-2 text-left bg-[var(--bg-surface-2)] border-b border-[var(--border-subtle)]">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={someSelected && !allSelected}
                    onChange={handleSelectAll}
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {visibleColumns.map((col) => (
                <th
                  key={col.id}
                  role="columnheader"
                  aria-sort={
                    sort?.column === col.id
                      ? sort.direction === "asc" ? "ascending" : "descending"
                      : col.sortable ? "none" : undefined
                  }
                  style={{ width: col.width }}
                  className={clsx(
                    "px-4 py-2 text-left text-xs font-medium text-[var(--text-tertiary)]",
                    "bg-[var(--bg-surface-2)] border-b border-[var(--border-subtle)] whitespace-nowrap",
                    col.sortable && "cursor-pointer hover:text-[var(--text-secondary)] select-none",
                    col.className
                  )}
                  onClick={col.sortable ? () => handleSort(col.id) : undefined}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {col.sortable && (
                      sort?.column === col.id ? (
                        sort.direction === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                      ) : (
                        <ChevronsUpDown size={12} className="opacity-40" />
                      )
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} role="row" className="border-b border-[var(--border-subtle)] animate-skeleton">
                  {selectable && <td className="px-4 py-3 w-10"><div className="h-4 w-4 rounded bg-[var(--bg-surface-2)]" /></td>}
                  {visibleColumns.map((col) => (
                    <td key={col.id} className="px-4 py-3">
                      <div className="h-4 rounded bg-[var(--bg-surface-2)]" style={{ width: "60%" }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr role="row">
                <td
                  colSpan={visibleColumns.length + (selectable ? 1 : 0)}
                  className="py-0 text-center"
                >
                  {emptyState}
                </td>
              </tr>
            ) : (
              rows.map((row, index) => {
                const isSelected = selectedIds?.has(row.id) ?? false;
                return (
                  <tr
                    key={row.id}
                    role="row"
                    aria-selected={selectable ? isSelected : undefined}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={clsx(
                      rowHeight,
                      "border-b border-[var(--border-subtle)] transition-colors duration-100",
                      "last:border-0",
                      isSelected && "bg-[var(--info-bg)]/20",
                      (onRowClick ?? selectable) && "cursor-pointer",
                      !isSelected && (onRowClick ?? selectable) && "hover:bg-[var(--bg-surface-2)]",
                      rowClassName?.(row)
                    )}
                  >
                    {selectable && (
                      <td
                        className="px-4"
                        onClick={(e) => { e.stopPropagation(); handleRowSelect(row, index, e); }}
                      >
                        <Checkbox
                          checked={isSelected}
                          onChange={() => {}}
                          aria-label={`Select row`}
                        />
                      </td>
                    )}
                    {visibleColumns.map((col) => (
                      <td
                        key={col.id}
                        role="cell"
                        className={clsx("px-4 whitespace-nowrap", col.className)}
                      >
                        {col.cell(row, index)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
