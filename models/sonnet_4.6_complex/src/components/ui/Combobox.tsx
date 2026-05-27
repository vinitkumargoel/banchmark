import type { KeyboardEvent } from "react";
import { useState, useRef, useEffect, useId } from "react";
import { clsx } from "clsx";
import { ChevronDown, Check } from "lucide-react";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

interface ComboboxProps {
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder = "Select...",
  label,
  error,
  fullWidth = false,
  disabled = false,
}: ComboboxProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  const filtered = query
    ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      const opt = filtered[activeIndex];
      if (opt) { onChange(opt.value); setOpen(false); setQuery(""); }
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  }

  function handleSelect(opt: ComboboxOption) {
    onChange(opt.value);
    setOpen(false);
    setQuery("");
  }

  const listId = `${id}-list`;
  const activeId = activeIndex >= 0 ? `${id}-opt-${activeIndex}` : undefined;

  return (
    <div className={clsx("flex flex-col gap-1.5", fullWidth && "w-full")}>
      {label && (
        <label className="text-xs font-medium text-[var(--text-secondary)]">
          {label}
        </label>
      )}
      <div ref={containerRef} className="relative">
        <div
          className={clsx(
            "flex items-center h-8 bg-[var(--bg-surface)] border rounded-[6px]",
            "transition-colors duration-100 cursor-pointer",
            open ? "border-[var(--focus-ring)]" : error ? "border-[var(--danger-fg)]" : "border-[var(--border)] hover:border-[var(--border-strong)]",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          onClick={() => { if (!disabled) { setOpen((v) => !v); setTimeout(() => inputRef.current?.focus(), 50); } }}
        >
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            aria-controls={listId}
            aria-activedescendant={activeId}
            value={open ? query : (selected?.label ?? "")}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setOpen(true)}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={!open}
            className={clsx(
              "flex-1 h-full pl-3 pr-8 text-sm bg-transparent outline-none",
              "text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]",
              "cursor-pointer",
              open && "cursor-text"
            )}
          />
          <ChevronDown
            size={14}
            className={clsx(
              "absolute right-2.5 text-[var(--text-tertiary)] pointer-events-none transition-transform duration-100",
              open && "rotate-180"
            )}
          />
        </div>
        {open && (
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            className={clsx(
              "absolute z-40 left-0 right-0 top-full mt-1 max-h-52 overflow-y-auto",
              "bg-[var(--bg-surface)] border border-[var(--border)] rounded-[8px] py-1 animate-fade-in"
            )}
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-[var(--text-tertiary)]">No results</li>
            ) : (
              filtered.map((opt, i) => (
                <li
                  key={opt.value}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={opt.value === value}
                  onClick={() => handleSelect(opt)}
                  className={clsx(
                    "flex items-center gap-2 px-3 py-2 text-sm cursor-pointer",
                    "transition-colors duration-100",
                    i === activeIndex
                      ? "bg-[var(--bg-surface-2)]"
                      : "hover:bg-[var(--bg-surface-2)]"
                  )}
                >
                  <span className="flex-1 text-[var(--text-primary)]">{opt.label}</span>
                  {opt.value === value && <Check size={12} className="text-[var(--accent)] shrink-0" />}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
      {error && <p className="text-xs text-[var(--danger-fg)]">{error}</p>}
    </div>
  );
}
