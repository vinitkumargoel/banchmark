import { useEffect, useState } from 'react';
import { useDebounce } from '@/hooks/useDebounce';

interface Option {
  id: string;
  label: string;
}

interface FilterBarProps {
  searchValue: string;
  onSearch: (value: string) => void;
  chips: { key: string; options: Option[]; value: string[]; onChange: (value: string[]) => void }[];
}

export function FilterBar({ searchValue, onSearch, chips }: FilterBarProps) {
  const [search, setSearch] = useState(searchValue);
  const debounced = useDebounce(search, 150);

  useEffect(() => {
    onSearch(debounced);
  }, [debounced]);

  return (
    <div className="mb-3 flex flex-wrap items-start gap-2">
      <input
        className="h-9 flex-1 min-w-[220px] rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-sm"
        value={search}
        placeholder="Search..."
        onChange={(event) => setSearch(event.target.value)}
      />
      {chips.map((chip) => (
        <select
          key={chip.key}
          value={chip.value[0] ?? ''}
          onChange={(event) => chip.onChange(event.target.value ? [event.target.value] : [])}
          className="h-9 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-sm"
        >
          <option value="">All</option>
          {chip.options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
}
