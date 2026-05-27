import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx } from "clsx";
import { IconButton } from "./IconButton";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, pageSize, total, onChange, className }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  function getPageNums(): Array<number | "ellipsis"> {
    const pages: Array<number | "ellipsis"> = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("ellipsis");
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
        pages.push(i);
      }
      if (page < totalPages - 2) pages.push("ellipsis");
      pages.push(totalPages);
    }
    return pages;
  }

  return (
    <div className={clsx("flex items-center gap-2 text-sm", className)}>
      <span className="text-[var(--text-tertiary)] text-xs">
        {total === 0 ? "No results" : `${start}–${end} of ${total}`}
      </span>
      <div className="flex items-center gap-1 ml-auto">
        <IconButton
          aria-label="Previous page"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          size="sm"
        >
          <ChevronLeft size={14} />
        </IconButton>
        {getPageNums().map((p, i) =>
          p === "ellipsis" ? (
            <span key={`e-${i}`} className="w-7 h-7 flex items-center justify-center text-[var(--text-tertiary)] text-xs">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onChange(p as number)}
              className={clsx(
                "w-7 h-7 rounded-[6px] text-xs font-medium transition-colors",
                page === p
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
              )}
              aria-current={page === p ? "page" : undefined}
            >
              {p}
            </button>
          )
        )}
        <IconButton
          aria-label="Next page"
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
          size="sm"
        >
          <ChevronRight size={14} />
        </IconButton>
      </div>
    </div>
  );
}
