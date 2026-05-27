import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Checkbox } from "./Checkbox";
import { Menu } from "./Menu";

export interface DataColumn<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
}

interface DataTableProps<T extends { id: string }> {
  rows: T[];
  columns: DataColumn<T>[];
  selected: string[];
  onSelectedChange: (ids: string[]) => void;
  density?: "compact" | "comfortable";
}

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  selected,
  onSelectedChange,
  density = "comfortable"
}: DataTableProps<T>) {
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const [visible, setVisible] = useState(columns.map((item) => item.key));
  const [anchor, setAnchor] = useState<number | null>(null);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((item) => item.key === sort.key);
    if (!column?.sortValue) return rows;
    return [...rows].sort((a, b) => {
      const left = column.sortValue?.(a);
      const right = column.sortValue?.(b);
      if (left === right) return 0;
      if (left == null) return 1;
      if (right == null) return -1;
      const result = left > right ? 1 : -1;
      return sort.dir === "asc" ? result : -result;
    });
  }, [columns, rows, sort]);

  const visibleCols = columns.filter((item) => visible.includes(item.key));

  return (
    <div className="overflow-auto rounded-[8px] border border-[var(--border-subtle)]">
      <div className="flex justify-end border-b border-[var(--border-subtle)] p-2">
        <Menu
          trigger={<span className="text-sm text-[var(--text-secondary)]">Columns</span>}
          items={columns.map((column) => ({
            id: column.key,
            label: `${visible.includes(column.key) ? "✓ " : ""}${column.label}`,
            onSelect: () => {
              const next = visible.includes(column.key) ? visible.filter((item) => item !== column.key) : [...visible, column.key];
              setVisible(next);
            }
          }))}
        />
      </div>
      <table role="table" className="w-full text-left text-sm">
        <thead className="bg-[var(--bg-surface-2)] text-[var(--text-secondary)]">
          <tr role="row">
            <th className="px-3 py-2">
              <Checkbox
                checked={selected.length > 0 && selected.length === rows.length}
                onChange={(checked) => onSelectedChange(checked ? rows.map((row) => row.id) : [])}
              />
            </th>
            {visibleCols.map((column) => (
              <th key={column.key} aria-sort={sort?.key === column.key ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
                <button
                  type="button"
                  className="px-3 py-2 font-medium"
                  onClick={() => {
                    if (!column.sortable) return;
                    const nextDir = sort?.key === column.key && sort.dir === "asc" ? "desc" : "asc";
                    setSort({ key: column.key, dir: nextDir });
                  }}
                >
                  {column.label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, rowIndex) => (
            <tr key={row.id} role="row" className="border-b border-[var(--border-subtle)]">
              <td className="px-3" style={{ height: density === "compact" ? 32 : 44 }}>
                <Checkbox
                  checked={selected.includes(row.id)}
                  onChange={(checked) => {
                    const ids = new Set(selected);
                    if (checked) ids.add(row.id);
                    if (!checked) ids.delete(row.id);
                    onSelectedChange(Array.from(ids));
                  }}
                />
                <button
                  type="button"
                  className="sr-only"
                  onClick={(event) => {
                    if (!event.shiftKey) {
                      setAnchor(rowIndex);
                      return;
                    }
                    if (anchor == null) return;
                    const [start, end] = [anchor, rowIndex].sort((a, b) => a - b);
                    if (end == null) return;
                    onSelectedChange(sorted.slice(start, end + 1).map((item) => item.id));
                  }}
                >
                  selection anchor
                </button>
              </td>
              {visibleCols.map((column) => (
                <td key={column.key} className="px-3 py-2">
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
