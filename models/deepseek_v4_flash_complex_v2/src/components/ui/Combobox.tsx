/* file: src/components/ui/Combobox.tsx */

import { useState, useRef, useEffect, type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

interface ComboboxOption {
  value: string;
  label: string;
}

interface ComboboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(
  ({ label, options, value, onChange, placeholder = 'Search…', error, className, id, ...props }, forwardedRef) => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    const selectedLabel = options.find((o) => o.value === value)?.label || '';

    const filtered = query
      ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
      : options;

    useEffect(() => {
      const handleClick = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClick);
      return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setActiveIndex((prev) => Math.max(prev - 1, -1));
          break;
        case 'Enter':
          e.preventDefault();
          if (activeIndex >= 0 && filtered[activeIndex]) {
            onChange(filtered[activeIndex]!.value);
            setQuery('');
            setOpen(false);
          } else if (open) {
            setOpen(false);
          }
          break;
        case 'Escape':
          setOpen(false);
          break;
      }
    };

    return (
      <div ref={containerRef} className="relative flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-secondary)]">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={forwardedRef || inputRef}
            id={inputId}
            role="combobox"
            aria-expanded={open}
            aria-activedescendant={activeIndex >= 0 ? `combo-opt-${activeIndex}` : undefined}
            aria-autocomplete="list"
            value={open ? query : selectedLabel}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => { setOpen(true); setQuery(''); }}
            onKeyDown={handleKeyDown}
            placeholder={open ? placeholder : selectedLabel || placeholder}
            className={clsx(
              'h-8 w-full px-2.5 pr-8 text-[13px] bg-[var(--bg-surface)] border radius-input',
              'text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]',
              'focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:border-transparent',
              error ? 'border-[var(--danger-fg)]' : 'border-[var(--border)] hover:border-[var(--border-strong)]',
              className,
            )}
            {...props}
          />
          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-tertiary)]" />
        </div>
        {open && (
          <div
            className="absolute z-50 top-full mt-1 left-0 right-0 bg-[var(--bg-surface)] border border-[var(--border)] radius-card shadow-overlay max-h-[200px] overflow-y-auto"
            role="listbox"
          >
            {filtered.length === 0 ? (
              <div className="px-3 py-2 text-[13px] text-[var(--text-tertiary)]">No results</div>
            ) : (
              filtered.map((opt, i) => (
                <div
                  key={opt.value}
                  id={`combo-opt-${i}`}
                  role="option"
                  aria-selected={opt.value === value}
                  className={clsx(
                    'px-3 py-1.5 text-[13px] cursor-pointer transition-colors',
                    i === activeIndex ? 'bg-[var(--bg-surface-2)]' : '',
                    opt.value === value ? 'text-[var(--accent)] font-medium' : 'text-[var(--text-primary)]',
                  )}
                  onClick={() => {
                    onChange(opt.value);
                    setQuery('');
                    setOpen(false);
                  }}
                >
                  {opt.label}
                </div>
              ))
            )}
          </div>
        )}
        {error && <span className="text-[11px] text-[var(--danger-fg)]">{error}</span>}
      </div>
    );
  },
);
Combobox.displayName = 'Combobox';