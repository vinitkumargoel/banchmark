import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./IconButton";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = getVisiblePages(page, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={clsx("flex items-center gap-1", className)}
    >
      <IconButton
        icon={<ChevronLeft className="w-4 h-4" />}
        aria-label="Previous page"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        size="sm"
      />
      {pages.map((p, i) =>
        p === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="px-2 text-sm text-[var(--text-tertiary)]"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            aria-current={p === page ? "page" : undefined}
            className={clsx(
              "inline-flex items-center justify-center w-8 h-8 text-sm rounded-[var(--radius-input)]",
              "transition-colors duration-100",
              p === page
                ? "bg-[var(--accent)] text-[var(--accent-fg)] font-medium"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
            )}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        )
      )}
      <IconButton
        icon={<ChevronRight className="w-4 h-4" />}
        aria-label="Next page"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        size="sm"
      />
    </nav>
  );
}

function getVisiblePages(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [1];

  if (current > 3) {
    pages.push("...");
  }

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push("...");
  }

  pages.push(total);
  return pages;
}
