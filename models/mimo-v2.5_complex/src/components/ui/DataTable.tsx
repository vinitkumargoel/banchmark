import { useState, useCallback, type ReactNode } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import clsx from 'clsx';

export interface Column<T> {
  id: string;
  header: string;
  sortable?: boolean;
  width?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  selectedKeys?: Set<string>;
  onSelectionChange?: (keys: Set<string>) => void;
  sortField?: string;
  sortDir?: 'asc' | 'desc';
  onSortChange?: (field: string, dir: 'asc' | 'desc') => void;
  density?: 'comfortable' | 'compact';
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  selectedKeys,
  onSelectionChange,
  sortField,
  sortDir,
  onSortChange,
  density = 'comfortable',
  onRowClick,
  emptyMessage = 'No data',
}: DataTableProps<T>) {
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(null);

  const handleSort = useCallback(
    (col: Column<T>) => {
      if (!col.sortable || !onSortChange) return;
      const newDir = sortField === col.id && sortDir === 'asc' ? 'desc' : 'asc';
      onSortChange(col.id, newDir);
    },
    [sortField, sortDir, onSortChange],
  );

  const handleRowSelect = useCallback(
    (key: string, index: number, e: React.MouseEvent | React.ChangeEvent<HTMLInputElement>) => {
      if (!onSelectionChange || !selectedKeys) return;
      const newSelected = new Set(selectedKeys);

      const isShift = 'shiftKey' in e && e.shiftKey;
      const isMeta = 'metaKey' in e && e.metaKey;
      const isCtrl = 'ctrlKey' in e && e.ctrlKey;

      if (isShift && lastSelectedIndex !== null) {
        const start = Math.min(lastSelectedIndex, index);
        const end = Math.max(lastSelectedIndex, index);
        for (let i = start; i <= end; i++) {
          const k = keyExtractor(data[i]!);
          if (isMeta || isCtrl) {
            newSelected.add(k);
          } else {
            newSelected.add(k);
          }
        }
      } else if (isMeta || isCtrl) {
        if (newSelected.has(key)) {
          newSelected.delete(key);
        } else {
          newSelected.add(key);
        }
      } else {
        if (newSelected.has(key) && newSelected.size === 1) {
          newSelected.clear();
        } else {
          newSelected.clear();
          newSelected.add(key);
        }
      }

      setLastSelectedIndex(index);
      onSelectionChange(newSelected);
    },
    [selectedKeys, onSelectionChange, lastSelectedIndex, data, keyExtractor],
  );

  const rowHeight = density === 'compact' ? 'h-8' : 'h-11';

  return (
    <div className="overflow-x-auto">
      <table role="table" className="w-full text-[13px]">
        <thead>
          <tr className="border-b border-[var(--border-subtle)]">
            {selectedKeys && onSelectionChange && (
              <th className="w-10 px-2 py-2 text-left">
                <input
                  type="checkbox"
                  className="rounded border-[var(--border)]"
                  checked={data.length > 0 && data.every((row) => selectedKeys.has(keyExtractor(row)))}
                  onChange={(e) => {
                    if (e.target.checked) {
                      onSelectionChange(new Set(data.map((row) => keyExtractor(row))));
                    } else {
                      onSelectionChange(new Set());
                    }
                  }}
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.id}
                className={clsx(
                  'px-3 py-2 text-left text-[11px] font-medium uppercase tracking-wider text-[var(--text-tertiary)]',
                  col.sortable && 'cursor-pointer select-none hover:text-[var(--text-secondary)]',
                )}
                style={col.width ? { width: col.width } : undefined}
                aria-sort={sortField === col.id ? sortDir === 'asc' ? 'ascending' : 'descending' : undefined}
                onClick={() => handleSort(col)}
              >
                <span className="flex items-center gap-1">
                  {col.header}
                  {col.sortable && (
                    sortField === col.id ? (
                      sortDir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                    ) : (
                      <ArrowUpDown className="h-3 w-3 opacity-40" />
                    )
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectedKeys ? 1 : 0)}
                className="px-3 py-12 text-center text-[var(--text-tertiary)]"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, index) => {
              const key = keyExtractor(row);
              const isSelected = selectedKeys?.has(key) ?? false;
              return (
                <tr
                  key={key}
                  role="row"
                  className={clsx(
                    'border-b border-[var(--border-subtle)] transition-colors',
                    rowHeight,
                    isSelected && 'bg-[var(--bg-surface-2)]',
                    onRowClick && 'cursor-pointer hover:bg-[var(--bg-surface-2)]',
                  )}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('input[type="checkbox"]')) return;
                    onRowClick?.(row);
                  }}
                >
                  {selectedKeys && onSelectionChange && (
                    <td className="px-2">
                      <input
                        type="checkbox"
                        className="rounded border-[var(--border)]"
                        checked={isSelected}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => handleRowSelect(key, index, e)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.id} className="px-3 py-1">
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
