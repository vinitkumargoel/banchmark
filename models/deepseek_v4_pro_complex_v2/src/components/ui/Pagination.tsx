// file: src/components/ui/Pagination.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { IconButton } from "./IconButton";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | "ellipsis")[] = [];
  const maxVisible = 5;

  if (totalPages <= maxVisible + 2) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    let start = Math.max(2, currentPage - 1);
    let end = Math.min(totalPages - 1, currentPage + 1);

    if (currentPage <= 2) end = Math.min(4, totalPages - 1);
    if (currentPage >= totalPages - 1) start = Math.max(totalPages - 3, 2);

    if (start > 2) pages.push("ellipsis");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push("ellipsis");
    pages.push(totalPages);
  }

  return (
    <nav
      aria-label="Pagination"
      className={clsx("flex items-center gap-1", className)}
    >
      <IconButton
        aria-label="Previous page"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
      </IconButton>
      {pages.map((page, i) =>
        page === "ellipsis" ? (
          <span key={`e-${i}`} className="px-1 text-text-tertiary text-xs">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={clsx(
              "flex h-7 w-7 items-center justify-center rounded-[var(--radius-input)] text-[13px] font-medium transition-colors",
              page === currentPage
                ? "bg-accent text-accent-fg"
                : "text-text-secondary hover:bg-bg-surface-2 hover:text-text-primary"
            )}
          >
            {page}
          </button>
        )
      )}
      <IconButton
        aria-label="Next page"
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight className="h-4 w-4" />
      </IconButton>
    </nav>
  );
}
