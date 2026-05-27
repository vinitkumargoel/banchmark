import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Checkbox, IconButton } from "@/components/ui";
import { MoreHorizontal } from "lucide-react";

export interface ColumnDef<T> {
  id: string;
  header: string;
  accessor?: (row: T) => ReactNode;
  sortable?: boolean;
  width?: string;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  sortKey,
  sortDirection,
  onSort,
  selectedIds,
  onSelectRow,
  onSelectAll,
  visibleColumns,
  onToggleColumn,
  onRowClick,
  getRowId = (row) => row.id,
}: {
  rows: T[];
  columns: ColumnDef<T>[];
  sortKey?: string;
  sortDirection?: "asc" | "desc";
  onSort?: (columnId: string) => void;
  selectedIds?: Set<string>;
  onSelectRow?: (id: string, shiftKey?: boolean, metaKey?: boolean) => void;
  onSelectAll?: (checked: boolean) => void;
  visibleColumns?: string[];
  onToggleColumn?: (columnId: string) => void;
  onRowClick?: (row: T) => void;
  getRowId?: (row: T) => string;
}): JSX.Element {
  const shownColumns = visibleColumns ? columns.filter((column) => visibleColumns.includes(column.id)) : columns;
  const allSelected = selectedIds && rows.length > 0 && rows.every((row) => selectedIds.has(getRowId(row)));
  return <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]"><table role="table" className="w-full border-collapse text-left text-sm"><thead><tr>{onSelectAll ? <th className="w-10 px-3 py-2"><Checkbox checked={allSelected} onChange={(event) => onSelectAll(event.currentTarget.checked)} aria-label="Select all rows" /></th> : null}{shownColumns.map((column) => <th key={column.id} aria-sort={column.sortable && sortKey === column.id ? sortDirection === "asc" ? "ascending" : "descending" : "none"} className={cn("border-b border-[var(--border-subtle)] px-3 py-2 font-medium text-[var(--text-secondary)]", column.className)} style={column.width ? { width: column.width } : undefined}>{column.sortable && onSort ? <button className="flex items-center gap-1" onClick={() => onSort(column.id)}>{column.header}<span className="text-[10px]">{sortKey === column.id ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}</span></button> : column.header}</th>)}{onToggleColumn ? <th className="w-10 px-2"><IconButton aria-label="Table column settings" tone="ghost"><MoreHorizontal className="h-4 w-4" /></IconButton></th> : null}</tr></thead><tbody>{rows.map((row) => { const rowId = getRowId(row); return <tr key={rowId} role="row" className={cn("border-b border-[var(--border-subtle)] hover:bg-[var(--bg-surface-2)]", onRowClick ? "cursor-pointer" : "")} onClick={() => onRowClick?.(row)}>{onSelectRow ? <td className="px-3 py-2"><Checkbox checked={selectedIds?.has(rowId)} onChange={(event) => { const native = event.nativeEvent as MouseEvent; onSelectRow(rowId, native.shiftKey, native.metaKey || native.ctrlKey); }} aria-label={`Select row ${rowId}`} /></td> : null}{shownColumns.map((column) => <td key={column.id} className={cn("px-3 py-2 align-top", column.className)}>{column.accessor ? column.accessor(row) : null}</td>)}</tr>; })}</tbody></table></div>;
}
