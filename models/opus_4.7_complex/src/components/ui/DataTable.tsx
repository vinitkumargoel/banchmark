// file: src/components/ui/DataTable.tsx
import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown, Settings2 } from "lucide-react";
import { Checkbox } from "./Checkbox";
import { Popover } from "./Popover";
import { cn } from "@/lib/cn";
import type { TableSelection } from "@/hooks/useTableSelection";

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  sortable?: boolean;
  align?: "left" | "right" | "center";
  width?: string;
  hideable?: boolean;
}

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowId: (row: T) => string;
  ariaLabel: string;
  sortKey?: string;
  sortDir?: "asc" | "desc";
  onSort?: (key: string) => void;
  selection?: TableSelection;
  onRowClick?: (row: T) => void;
  empty?: ReactNode;
  columnMenu?: boolean;
}

const alignClass = { left: "text-left", right: "text-right", center: "text-center" } as const;

export function DataTable<T>({ rows, columns, rowId, ariaLabel, sortKey, sortDir, onSort, selection, onRowClick, empty, columnMenu }: DataTableProps<T>) {
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const visible = columns.filter((c) => !hidden.has(c.key));
  const ids = rows.map(rowId);
  const allSel = selection !== undefined && ids.length > 0 && ids.every((id) => selection.isSelected(id));
  const someSel = selection !== undefined && !allSel && ids.some((id) => selection.isSelected(id));

  return (
    <div>
      {columnMenu && (
        <div className="flex justify-end px-1 pb-2">
          <Popover
            placement="bottom-end"
            anchor={
              <button type="button" className="inline-flex h-7 items-center gap-1.5 rounded-control border border-default bg-surface px-2 text-[12px] font-medium text-secondary hover:bg-surface-2">
                <Settings2 className="size-3.5" aria-hidden /> Columns
              </button>
            }
          >
            <div className="w-44 space-y-1 p-1">
              {columns.filter((c) => c.hideable).map((c) => (
                <Checkbox
                  key={c.key}
                  checked={!hidden.has(c.key)}
                  onChange={(on) => setHidden((prev) => { const n = new Set(prev); on ? n.delete(c.key) : n.add(c.key); return n; })}
                  label={c.header}
                  className="w-full px-1 py-1"
                />
              ))}
            </div>
          </Popover>
        </div>
      )}
      <div className="overflow-x-auto rounded-card border border-subtle">
        <table className="w-full border-collapse text-[13px]" aria-label={ariaLabel}>
          <thead>
            <tr className="border-b border-subtle bg-surface-2/60">
              {selection && (
                <th className="w-9 px-3" scope="col">
                  <Checkbox aria-label="Select all rows" checked={allSel} indeterminate={someSel} onChange={() => selection.toggleAll(ids)} />
                </th>
              )}
              {visible.map((c) => {
                const active = sortKey === c.key;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    style={c.width ? { width: c.width } : undefined}
                    aria-sort={c.sortable ? (active ? (sortDir === "asc" ? "ascending" : "descending") : "none") : undefined}
                    className={cn("overline whitespace-nowrap px-3 py-2 font-medium text-tertiary", alignClass[c.align ?? "left"])}
                  >
                    {c.sortable ? (
                      <button type="button" onClick={() => onSort?.(c.key)} className="inline-flex items-center gap-1 hover:text-secondary">
                        {c.header}
                        {active ? (sortDir === "asc" ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />) : <ChevronsUpDown className="size-3 opacity-50" />}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const id = rowId(row);
              const sel = selection?.isSelected(id) ?? false;
              return (
                <tr
                  key={id}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn("h-[var(--row-h)] border-b border-subtle last:border-0 transition-colors", onRowClick && "cursor-pointer", sel ? "bg-info-soft/40" : "hover:bg-surface-2/60")}
                >
                  {selection && (
                    <td className="px-3" onClick={(e) => e.stopPropagation()}>
                      <Checkbox aria-label={`Select row`} checked={sel} onChange={() => undefined} onClick={(e) => selection.toggleRow(i, ids, e)} />
                    </td>
                  )}
                  {visible.map((c) => (
                    <td key={c.key} className={cn("px-3 align-middle text-secondary", alignClass[c.align ?? "left"])}>
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && <div className="p-6">{empty}</div>}
      </div>
    </div>
  );
}
