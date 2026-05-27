// file: src/components/ui/Pagination.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./IconButton";
import { cn } from "@/lib/cn";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, pageSize, total, onPageChange, className }: PaginationProps) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className={cn("flex items-center justify-between gap-4 text-[13px] text-secondary", className)}>
      <p className="tnum">
        {from}–{to} of <span className="text-primary">{total}</span>
      </p>
      <div className="flex items-center gap-1.5">
        <IconButton
          aria-label="Previous page"
          size="sm"
          icon={<ChevronLeft className="size-4" />}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        />
        <span className="tnum px-1">
          {page} / {pageCount}
        </span>
        <IconButton
          aria-label="Next page"
          size="sm"
          icon={<ChevronRight className="size-4" />}
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        />
      </div>
    </div>
  );
}
