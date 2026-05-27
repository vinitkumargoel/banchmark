import { type MouseEvent, type ReactNode, useMemo, useState } from 'react';
import { cx } from '@/lib/classNames';

export interface Column<T> {
  id: keyof T & string;
  title: string;
  sortable?: boolean;
  hidden?: boolean;
  render?: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowKey: keyof T & string;
  selected: string[];
  onSelect: (rows: string[], append: boolean, range: boolean) => void;
  onSort: (column: keyof T & string, direction: 'asc' | 'desc') => void;
  sortBy: keyof T & string;
  direction: 'asc' | 'desc';
  visibleColumns: Array<keyof T & string>;
  onColumnVisibility?: (columns: Array<keyof T & string>) => void;
}

export function DataTable<T extends object>({
  data,
  columns,
  rowKey,
  selected,
  onSelect,
  onSort,
  sortBy,
  direction,
  visibleColumns,
}: DataTableProps<T>) {
  const [menuOpen, setMenuOpen] = useState(false);
  const visible = columns.filter((column) => visibleColumns.includes(column.id));
  const rowList = useMemo(() => {
    const mapped = [...data].sort((left, right) => {
      const rawA = (left as Record<string, unknown>)[sortBy as string];
      const rawB = (right as Record<string, unknown>)[sortBy as string];
      if (rawA === rawB) {
        return 0;
      }
      const a = rawA as string | number;
      const b = rawB as string | number;
      return direction === 'asc' ? (a > b ? 1 : -1) : (a < b ? 1 : -1);
    });
    return mapped;
  }, [data, direction, sortBy]);

  const toggleColumn = (id: keyof T & string) => {
    return;
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" onClick={() => setMenuOpen((value) => !value)} className="text-xs">Columns</button>
        {menuOpen ? (
          <div className="absolute z-10 rounded border border-[var(--border)] bg-[var(--bg-surface)] p-2">
            {columns.map((column) => (
              <label key={column.id} className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={visibleColumns.includes(column.id)}
                  onChange={() => toggleColumn(column.id)}
                />
                {column.title}
              </label>
            ))}
          </div>
        ) : null}
      </div>
      <div className="overflow-auto">
        <table role="table" className="min-w-full text-sm">
          <thead>
            <tr role="row" className="text-left text-xs text-[var(--text-tertiary)]">
              <th className="px-2 py-2">
                <input
                  type="checkbox"
                  checked={selected.length === data.length && data.length > 0}
                  onChange={(event) =>
                    onSelect(
                      event.target.checked
                        ? rowList.map((row) => String((row as Record<string, unknown>)[rowKey as string]))
                        : [],
                      false,
                      false,
                    )
                  }
                  aria-label="Select all rows"
                />
              </th>
              {visible.map((column) => {
                const isSorted = sortBy === column.id;
                return (
                  <th
                    key={column.id}
                    role="columnheader"
                    aria-sort={isSorted ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}
                    className="cursor-pointer px-2 py-2"
                    onClick={() => onSort(column.id, direction === 'asc' ? 'desc' : 'asc')}
                  >
                    {column.title}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rowList.map((row, index) => {
              const record = row as Record<string, unknown>;
              const isSelected = selected.includes(String(record[rowKey as string]));
              const lastIndex = rowList.length - 1;
              const rowId = String(record[rowKey as string]);
              return (
                <tr
                  key={rowId}
                  role="row"
                  className={cx('border-t border-[var(--border)]', isSelected ? 'bg-[var(--bg-surface-2)]' : '')}
                >
                  <td className="px-2 py-2">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onClick={(event: MouseEvent<HTMLInputElement>) =>
                        onSelect([rowId], event.metaKey || event.ctrlKey, event.shiftKey && index !== lastIndex)
                      }
                      aria-label={`Select ${rowId}`}
                    />
                  </td>
                  {visible.map((column) => (
                    <td key={column.id} className="px-2 py-2">
                      {column.render ? column.render(row) : String(record[column.id])}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
