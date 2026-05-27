import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { IconButton } from './IconButton';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | '...')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push('...');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) pages.push('...');
    pages.push(totalPages);
  }

  return (
    <nav
      aria-label="Pagination"
      className={clsx('flex items-center gap-1 text-[13px]', className)}
    >
      <IconButton
        aria-label="Previous page"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        size="sm"
      >
        <ChevronLeft className="h-4 w-4" />
      </IconButton>
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className="px-1 text-[var(--text-tertiary)]">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={clsx(
              'h-7 min-w-[28px] rounded-[4px] px-1.5 text-[13px] font-medium transition-colors',
              p === page
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]',
            )}
          >
            {p}
          </button>
        ),
      )}
      <IconButton
        aria-label="Next page"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        size="sm"
      >
        <ChevronRight className="h-4 w-4" />
      </IconButton>
    </nav>
  );
}
