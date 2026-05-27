import { Button } from "./Button";

type Props = { page: number; pages: number; onChange: (page: number) => void };

export function Pagination({ page, pages, onChange }: Props) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Button size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</Button>
      <span className="text-sm text-[var(--text-secondary)]">Page {page} of {pages}</span>
      <Button size="sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</Button>
    </div>
  );
}
