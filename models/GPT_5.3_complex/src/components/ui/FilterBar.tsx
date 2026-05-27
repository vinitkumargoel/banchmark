import type { ReactNode } from "react";
import { Search } from "lucide-react";
import { Input } from "./Input";

interface FilterBarProps {
  search: string;
  onSearch: (value: string) => void;
  filters: ReactNode;
  actions?: ReactNode;
}

export function FilterBar({ search, onSearch, filters, actions }: FilterBarProps) {
  return (
    <div className="card flex flex-wrap items-center gap-2">
      <div className="relative min-w-72 flex-1">
        <Search className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-[var(--text-tertiary)]" />
        <Input data-page-search="true" value={search} onChange={(event) => onSearch(event.target.value)} className="pl-8" placeholder="Search" />
      </div>
      <div className="flex flex-wrap items-center gap-2">{filters}</div>
      {actions ? <div className="ml-auto">{actions}</div> : null}
    </div>
  );
}
