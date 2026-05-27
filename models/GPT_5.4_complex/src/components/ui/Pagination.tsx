import { Button } from "@/components/ui/Button";

interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  return (
    <div className="flex items-center gap-2">
      <Button tone="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </Button>
      <span className="text-sm text-[var(--text-secondary)]">
        Page {page} of {pageCount}
      </span>
      <Button tone="secondary" disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </div>
  );
}
