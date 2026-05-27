import { useMemo, useState, useRef, useEffect, useCallback, KeyboardEvent } from 'react';
import { useFocusTrap } from '@/hooks/useFocusTrap';

export interface ComboOption {
  id: string;
  label: string;
}

interface ComboboxProps {
  options: ComboOption[];
  value?: string;
  placeholder?: string;
  onSelect: (option: ComboOption) => void;
  onSearch?: (query: string) => void;
}

export function Combobox({ options, value, placeholder, onSelect, onSearch }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const ref = useFocusTrap<HTMLDivElement>(open);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const list = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase())),
    [query, options],
  );
  const activeOption = list[active];

  useEffect(() => {
    onSearch?.(query);
  }, [onSearch, query]);

  const setValue = useCallback((entry: ComboOption) => {
    onSelect(entry);
    setQuery('');
    setOpen(false);
    setActive(0);
  }, [onSelect]);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((prev) => (prev + 1) % Math.max(1, list.length));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((prev) => (prev === 0 ? Math.max(0, list.length - 1) : prev - 1));
    }
    if (event.key === 'Enter' && activeOption) {
      event.preventDefault();
      setValue(activeOption);
    }
    if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        role="combobox"
        aria-expanded={open}
        aria-controls="combo-options"
        aria-activedescendant={activeOption ? `combo-${activeOption.id}` : undefined}
        value={query}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          setOpen(true);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        className="h-9 w-full rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-sm"
      />
      <div className="sr-only">Current value {value ?? 'none'}</div>
      {open ? (
        <div
          ref={ref}
          id="combo-options"
          role="listbox"
          className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded border border-[var(--border)] bg-[var(--bg-surface)]"
        >
          {list.map((option, index) => (
            <button
              id={`combo-${option.id}`}
              key={option.id}
              role="option"
              aria-selected={index === active}
              onMouseDown={() => setValue(option)}
              className={index === active ? 'w-full bg-[var(--bg-surface-2)] px-3 py-2 text-left' : 'w-full px-3 py-2 text-left'}
            >
              {option.label}
            </button>
          ))}
          {!list.length ? <div className="px-3 py-2 text-xs text-[var(--text-tertiary)]">No results</div> : null}
        </div>
      ) : null}
    </div>
  );
}
