import { Search } from "lucide-react";
import { Input } from "./Input";
import { Select } from "./Select";

type Filter = { key: string; label: string; value: string; options: { value: string; label: string }[] };
type Props = { search: string; onSearch: (value: string) => void; filters: Filter[]; onFilter: (key: string, value: string) => void };

export function FilterBar({ search, onSearch, filters, onFilter }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
      <label className="relative min-w-64 flex-1">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
        <Input data-page-search value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search" className="pl-8" />
      </label>
      {filters.map((filter) => (
        <label key={filter.key} className="grid gap-1">
          <span className="sr-only">{filter.label}</span>
          <Select value={filter.value} onChange={(event) => onFilter(filter.key, event.target.value)}>
            <option value="">{filter.label}</option>
            {filter.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </Select>
        </label>
      ))}
    </div>
  );
}
