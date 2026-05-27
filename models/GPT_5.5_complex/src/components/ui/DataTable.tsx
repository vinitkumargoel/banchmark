import { useMemo, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { ArrowDownUp, Columns3 } from "lucide-react";
import { Checkbox } from "./Checkbox";
import { Popover } from "./Popover";

export type Column<T> = {
  id: string;
  header: string;
  render: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
};

type Props<T> = {
  rows: T[];
  columns: Column<T>[];
  getId: (row: T) => string;
  sort: string;
  onSort: (sort: string) => void;
  selected?: string[];
  onSelect?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
};

export function DataTable<T>({ rows, columns, getId, sort, onSort, selected = [], onSelect, onRowClick }: Props<T>) {
  const [visible, setVisible] = useState(columns.map((column) => column.id));
  const [last, setLast] = useState<number | null>(null);
  const visibleColumns = columns.filter((column) => visible.includes(column.id));
  const sorted = useMemo(() => sortRows(rows, columns, sort), [columns, rows, sort]);
  const allSelected = sorted.length > 0 && sorted.every((row) => selected.includes(getId(row)));

  const selectRow = (id: string, index: number, event: MouseEvent) => {
    if (!onSelect) return;
    if (event.shiftKey && last !== null) {
      const start = Math.min(last, index);
      const end = Math.max(last, index);
      const range = sorted.slice(start, end + 1).map(getId);
      onSelect([...new Set([...selected, ...range])]);
    } else if (event.metaKey || event.ctrlKey) {
      onSelect(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
    } else {
      onSelect(selected.includes(id) ? selected.filter((item) => item !== id) : [id]);
    }
    setLast(index);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="flex justify-end border-b border-[var(--border-subtle)] p-2">
        <Popover trigger={() => <button type="button" className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)]"><Columns3 size={14} /> Columns</button>}>
          {() => <div className="grid gap-1">{columns.map((column) => <label key={column.id} className="flex gap-2 text-sm"><Checkbox checked={visible.includes(column.id)} onChange={() => setVisible((items) => items.includes(column.id) ? items.filter((item) => item !== column.id) : [...items, column.id])} />{column.header}</label>)}</div>}
        </Popover>
      </div>
      <div role="table" className="min-w-full">
        <div role="row" className="grid" style={{ gridTemplateColumns: `${onSelect ? "44px " : ""}repeat(${visibleColumns.length}, minmax(120px, 1fr))` }}>
          {onSelect ? <div role="columnheader" className="border-b border-[var(--border-subtle)] p-2"><Checkbox checked={allSelected} onChange={() => onSelect(allSelected ? [] : sorted.map(getId))} /></div> : null}
          {visibleColumns.map((column) => (
            <button key={column.id} role="columnheader" aria-sort={sort.startsWith(column.id) ? (sort.endsWith(":desc") ? "descending" : "ascending") : "none"} className="flex items-center gap-1 border-b border-[var(--border-subtle)] p-2 text-left text-xs font-semibold text-[var(--text-secondary)]" onClick={() => onSort(sort === `${column.id}:asc` ? `${column.id}:desc` : `${column.id}:asc`)}>
              {column.header}<ArrowDownUp size={12} />
            </button>
          ))}
        </div>
        {sorted.map((row, index) => {
          const id = getId(row);
          return (
            <div key={id} role="row" className="grid min-h-[var(--row-height)] border-b border-[var(--border-subtle)] last:border-b-0 hover:bg-[var(--bg-surface-2)]" style={{ gridTemplateColumns: `${onSelect ? "44px " : ""}repeat(${visibleColumns.length}, minmax(120px, 1fr))` }}>
              {onSelect ? <div role="cell" className="p-2"><Checkbox checked={selected.includes(id)} onClick={(event) => selectRow(id, index, event)} readOnly /></div> : null}
              {visibleColumns.map((column) => (
                <button key={column.id} role="cell" type="button" onClick={() => onRowClick?.(row)} className="min-w-0 p-2 text-left text-sm text-[var(--text-primary)]">
                  {column.render(row)}
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function sortRows<T>(rows: T[], columns: Column<T>[], sort: string): T[] {
  const [id, direction] = sort.split(":");
  const column = columns.find((item) => item.id === id);
  if (!column?.sortValue) return rows;
  return [...rows].sort((a, b) => {
    const left = column.sortValue?.(a) ?? "";
    const right = column.sortValue?.(b) ?? "";
    return (left > right ? 1 : -1) * (direction === "desc" ? -1 : 1);
  });
}
