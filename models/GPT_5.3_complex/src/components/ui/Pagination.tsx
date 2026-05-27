import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./IconButton";

interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  return (
    <div className="flex items-center gap-2">
      <IconButton
        label="Previous page"
        icon={<ChevronLeft className="h-4 w-4" />}
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
      />
      <span className="text-sm tabular">
        {page} / {pageCount}
      </span>
      <IconButton
        label="Next page"
        icon={<ChevronRight className="h-4 w-4" />}
        onClick={() => onChange(Math.min(pageCount, page + 1))}
        disabled={page === pageCount}
      />
    </div>
  );
}
