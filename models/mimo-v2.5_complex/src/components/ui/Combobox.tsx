import { useState, useRef, useEffect, useMemo, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

interface ComboboxOption {
  value: string;
  label: string;
}

interface ComboboxProps {
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function Combobox({ options, value, onChange, placeholder, className, disabled }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const selectedLabel = options.find((o) => o.value === value)?.label ?? '';

  const filtered = useMemo(() => {
    if (!query) return options;
    const q = query.toLowerCase();
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    );
  }, [options, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const selectOption = (opt: ComboboxOption) => {
    onChange(opt.value);
    setQuery('');
    setOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const opt = filtered[activeIndex];
      if (opt) selectOption(opt);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setQuery('');
    }
  };

  const activeDescendant = open && filtered[activeIndex]
    ? `${id}-option-${filtered[activeIndex]!.value}`
    : undefined;

  return (
    <div className={clsx('relative', className)}>
      <div className="relative">
        <input
          ref={inputRef}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-listbox`}
          aria-activedescendant={activeDescendant}
          aria-autocomplete="list"
          placeholder={selectedLabel || placeholder}
          value={open ? query : selectedLabel}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={clsx(
            'h-8 w-full rounded-[6px] border bg-[var(--bg-surface)] pl-3 pr-8 text-[13px]',
            'text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
            'outline-none transition-colors duration-150',
            'focus:border-[var(--focus-ring)] focus:ring-2 focus:ring-[var(--focus-ring)]/20',
            'border-[var(--border)] hover:border-[var(--border-strong)]',
            'disabled:opacity-40',
          )}
        />
        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-tertiary)] pointer-events-none" />
      </div>
      {open && filtered.length > 0 && (
        <ul
          id={`${id}-listbox`}
          ref={listRef}
          role="listbox"
          className={clsx(
            'absolute z-50 mt-1 w-full max-h-60 overflow-auto rounded-lg',
            'border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1',
            'shadow-[var(--shadow-overlay)]',
          )}
        >
          {filtered.map((opt, i) => (
            <li
              key={opt.value}
              id={`${id}-option-${opt.value}`}
              role="option"
              aria-selected={opt.value === value}
              onClick={() => selectOption(opt)}
              onMouseEnter={() => setActiveIndex(i)}
              className={clsx(
                'rounded-[4px] px-2 py-1.5 text-[13px] cursor-pointer',
                i === activeIndex ? 'bg-[var(--bg-surface-2)]' : '',
                opt.value === value ? 'font-medium' : '',
              )}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
