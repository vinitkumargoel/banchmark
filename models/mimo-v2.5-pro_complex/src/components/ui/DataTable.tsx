import { type ReactNode, useState, useCallback } from "react";
import clsx from "clsx";
import { ChevronUp, ChevronDown, Columns3 } from "lucide-react";
import { IconButton } from "./IconButton";
import { Checkbox } from "./Checkbox";
import { Menu } from "./Menu";

export interface Column<T> {
  id: string;
  header: string;
  accessor: (row: T) => ReactNode;
  sortable?: boolean;
  width?: string;
  hideable?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  getRowId: (row: T) => string;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
  density?: "compact" | "comfortable";
  emptyState?: ReactNode;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  getRowId,
  selectedIds = [],
  onSelectionChange,
  onRowClick,
  density = "comfortable",
  emptyState,
  className,
}: DataTableProps<T>) {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [lastClickedIndex, setLastClickedIndex] = useState<number | null>(null);

  const visibleColumns = columns.filter((col) => !hiddenColumns.has(col.id));

  const handleSort = useCallback(
    (columnId: string) => {
      if (sortColumn === columnId) {
        setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortColumn(columnId);
        setSortDirection("asc");
      }
    },
    [sortColumn]
  );

  const handleSelectAll = useCallback(() => {
    if (!onSelectionChange) return;
    const allIds = data.map(getRowId);
    const allSelected = allIds.every((id) => selectedIds.includes(id));
    onSelectionChange(allSelected ? [] : allIds);
  }, [data, getRowId, selectedIds, onSelectionChange]);

  const handleRowSelect = useCallback(
    (rowId: string, index: number, shiftKey: boolean) => {
      if (!onSelectionChange) return;

      if (shiftKey && lastClickedIndex !== null && lastClickedIndex !== index) {
        const start = Math.min(lastClickedIndex, index);
        const end = Math.max(lastClickedIndex, index);
        const rangeIds = data.slice(start, end + 1).map(getRowId);
        const newSelected = [...new Set([...selectedIds, ...rangeIds])];
        onSelectionChange(newSelected);
      } else {
        const isSelected = selectedIds.includes(rowId);
        onSelectionChange(
          isSelected
            ? selectedIds.filter((id) => id !== rowId)
            : [...selectedIds, rowId]
        );
      }
      setLastClickedIndex(index);
    },
    [data, getRowId, selectedIds, onSelectionChange, lastClickedIndex]
  );

  const rowHeight = density === "compact" ? "h-8" : "h-11";
  const allSelected =
    data.length > 0 && data.every((row) => selectedIds.includes(getRowId(row)));

  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className={clsx("overflow-x-auto", className)}>
      <div className="flex items-center justify-end mb-2">
        <Menu
          trigger={
            <IconButton
              icon={<Columns3 className="w-4 h-4" />}
              aria-label="Column visibility"
              size="sm"
            />
          }
          items={columns
            .filter((col) => col.hideable !== false)
            .map((col) => ({
              id: col.id,
              label: col.header,
            }))}
          onSelect={(colId) => {
            setHiddenColumns((prev) => {
              const next = new Set(prev);
              if (next.has(colId)) {
                next.delete(colId);
              } else {
                next.add(colId);
              }
              return next;
            });
          }}
        />
      </div>
      <table role="table" className="w-full border-collapse">
        <thead>
          <tr className="border-b border-[var(--border-subtle)]">
            {onSelectionChange && (
              <th className="w-10 px-2">
                <Checkbox
                  checked={allSelected}
                  aria-label="Select all"
                  onChange={handleSelectAll}
                />
              </th>
            )}
            {visibleColumns.map((col) => (
              <th
                key={col.id}
                className={clsx(
                  "px-3 text-left text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-[0.06em]",
                  rowHeight,
                  col.sortable && "cursor-pointer select-none hover:text-[var(--text-secondary)]"
                )}
                style={{ width: col.width }}
                onClick={col.sortable ? () => handleSort(col.id) : undefined}
                aria-sort={
                  sortColumn === col.id
                    ? sortDirection === "asc"
                      ? "ascending"
                      : "descending"
                    : undefined
                }
              >
                <span className="inline-flex items-center gap-1">
                  {col.header}
                  {col.sortable && sortColumn === col.id && (
                    sortDirection === "asc" ? (
                      <ChevronUp className="w-3 h-3" />
                    ) : (
                      <ChevronDown className="w-3 h-3" />
                    )
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => {
            const rowId = getRowId(row);
            const isSelected = selectedIds.includes(rowId);
            return (
              <tr
                key={rowId}
                role="row"
                className={clsx(
                  "border-b border-[var(--border-subtle)] transition-colors",
                  isSelected && "bg-[var(--info-bg)]",
                  onRowClick && "cursor-pointer hover:bg-[var(--bg-surface-2)]"
                )}
                onClick={() => onRowClick?.(row)}
              >
                {onSelectionChange && (
                  <td className="w-10 px-2">
                    <Checkbox
                      checked={isSelected}
                      aria-label={`Select row ${rowId}`}
                      onChange={(e) => {
                        e.stopPropagation();
                        handleRowSelect(rowId, index, (e.nativeEvent as MouseEvent).shiftKey);
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </td>
                )}
                {visibleColumns.map((col) => (
                  <td
                    key={col.id}
                    className={clsx("px-3 text-sm text-[var(--text-primary)]", rowHeight)}
                  >
                    {col.accessor(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
