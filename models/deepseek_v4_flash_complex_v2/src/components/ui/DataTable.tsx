/* file: src/components/ui/DataTable.tsx */

import { useState, useMemo, type ReactNode } from 'react';
import clsx from 'clsx';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronDown, EyeOff } from 'lucide-react';
import { Checkbox } from './Checkbox.tsx';
import { useUiStore } from '../../stores/uiStore.ts';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
  onSort?: (key: string) => void;
  selected?: Set<string>;
  onSelectionChange?: (selected: Set<string>) => void;
  onRowClick?: (row: T) => void;
  loading?: boolean;
}

export function DataTable<T>({
  columns, data, rowKey, sortKey, sortDir, onSort, selected, onSelectionChange, onRowClick, loading,
}: DataTableProps<T>) {
  const density = useUiStore((s) => s.density);
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(new Set(columns.map((c) => c.key)));
  const [showColumnMenu, setShowColumnMenu] = useState(false);

  const visibleCols = useMemo(() => columns.filter((c) => visibleColumns.has(c.key)), [columns, visibleColumns]);

  const toggleColumn = (key: string) => {
    setVisibleColumns((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const rowHeight = density === 'compact' ? 'h-8' : 'h-11';
  const allSelected = data.length > 0 && selected && selected.size === data.length;

  return (
    <div className="overflow-x-auto border border-[var(--border-subtle)] radius-card" role="table">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-2)]">
        <span className="text-[11px] font-medium text-[var(--text-tertiary)]">{data.length} items</span>
        <div className="relative">
          <button onClick={() => setShowColumnMenu(!showColumnMenu)} className="flex items-center gap-1 text-[11px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
            <EyeOff size={12} /> Columns <ChevronDown size={10} />
          </button>
          {showColumnMenu && (
            <div className="absolute right-0 top-full mt-1 bg-[var(--bg-surface)] border border-[var(--border)] radius-card shadow-overlay z-10 p-1 min-w-[160px]">
              {columns.map((col) => (
                <label key={col.key} className="flex items-center gap-2 px-2 py-1 text-[12px] cursor-pointer hover:bg-[var(--bg-surface-2)]">
                  <input type="checkbox" checked={visibleColumns.has(col.key)} onChange={() => toggleColumn(col.key)} className="sr-only" />
                  <div className={clsx('w-3 h-3 rounded-[2px] border', visibleColumns.has(col.key) ? 'bg-[var(--accent)] border-[var(--accent)]' : 'border-[var(--border)]')} />
                  {col.label}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Header */}
      <div className="flex border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]" role="row">
        {onSelectionChange && (
          <div className={clsx('flex items-center px-3', rowHeight)}>
            <Checkbox checked={!!allSelected} onChange={() => {
              if (!selected) return;
              if (allSelected) onSelectionChange(new Set());
              else onSelectionChange(new Set(data.map(rowKey)));
            }} />
          </div>
        )}
        {visibleCols.map((col) => (
          <div
            key={col.key}
            role="columnheader"
            aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
            className={clsx(
              'flex items-center gap-1 px-3 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)] select-none',
              rowHeight,
              col.sortable && 'cursor-pointer hover:text-[var(--text-primary)]',
            )}
            style={col.width ? { width: col.width, minWidth: col.width } : { flex: 1 }}
            onClick={() => col.sortable && onSort?.(col.key)}
          >
            {col.label}
            {col.sortable && (
              sortKey === col.key
                ? (sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />)
                : <ArrowUpDown size={12} className="opacity-0 group-hover:opacity-100" />
            )}
          </div>
        ))}
      </div>

      {/* Body */}
      {loading ? (
        <div className="p-8 text-center text-[13px] text-[var(--text-tertiary)]">Loading…</div>
      ) : data.length === 0 ? (
        <div className="p-8 text-center text-[13px] text-[var(--text-tertiary)]">No data</div>
      ) : (
        data.map((row) => {
          const key = rowKey(row);
          const isSelected = selected?.has(key);
          return (
            <div
              key={key}
              role="row"
              aria-selected={isSelected}
              className={clsx(
                'flex border-b border-[var(--border-subtle)] last:border-b-0 transition-colors',
                onRowClick && 'cursor-pointer hover:bg-[var(--bg-surface-2)]',
                isSelected && 'bg-[var(--info-bg)]',
              )}
              onClick={() => onRowClick?.(row)}
            >
              {onSelectionChange && (
                <div className={clsx('flex items-center px-3', rowHeight)} onClick={(e) => e.stopPropagation()}>
                  <Checkbox checked={!!isSelected} onChange={() => {
                    const next = new Set(selected);
                    if (isSelected) next.delete(key);
                    else next.add(key);
                    onSelectionChange(next);
                  }} />
                </div>
              )}
              {visibleCols.map((col) => (
                <div
                  key={col.key}
                  className={clsx('flex items-center px-3 text-[13px] text-[var(--text-primary)] overflow-hidden', rowHeight)}
                  style={col.width ? { width: col.width, minWidth: col.width } : { flex: 1 }}
                >
                  {col.render(row)}
                </div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
}