// file: src/components/ui/Combobox.tsx
import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type KeyboardEvent,
} from "react";
import clsx from "clsx";
import { ChevronDown, X } from "lucide-react";

interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

interface ComboboxProps {
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  emptyMessage?: string;
  filter?: boolean;
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder = "Select...",
  disabled = false,
  className,
  emptyMessage = "No results found",
  filter = true,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useRef(`combobox-list-${Math.random().toString(36).slice(2)}`).current;

  const selectedOption = options.find((o) => o.value === value);

  const filtered = filter
    ? options.filter((o) =>
        o.label.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  const reset = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        reset();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, reset]);

  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const el = listRef.current.children[activeIndex] as HTMLElement | undefined;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev < filtered.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : filtered.length - 1
        );
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (activeIndex >= 0 && filtered[activeIndex]) {
          onChange(filtered[activeIndex].value);
          reset();
        }
        break;
      case "Escape":
        e.preventDefault();
        reset();
        break;
      case "Tab":
        reset();
        break;
    }
  };

  return (
    <div ref={containerRef} className={clsx("relative w-full", className)}>
      {open ? (
        <div className="relative">
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-activedescendant={
              activeIndex >= 0 && filtered[activeIndex]
                ? `combobox-opt-${activeIndex}`
                : undefined
            }
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={clsx(
              "h-8 w-full rounded-[var(--radius-input)] border bg-bg-surface pl-2.5 pr-7 text-[13px] text-text-primary",
              "focus:outline-none focus:border-[var(--focus-ring)]",
              "border-border hover:border-border-strong"
            )}
          />
          <button
            type="button"
            className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-text-tertiary hover:text-text-secondary"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear input"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          className={clsx(
            "flex h-8 w-full items-center justify-between rounded-[var(--radius-input)] border bg-bg-surface pl-2.5 pr-2 text-[13px] text-left",
            "focus:outline-none focus:border-[var(--focus-ring)]",
            "border-border hover:border-border-strong",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          onClick={() => setOpen(true)}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className={selectedOption ? "text-text-primary" : "text-text-tertiary"}>
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-text-tertiary flex-shrink-0" />
        </button>
      )}

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          className={clsx(
            "absolute top-full left-0 right-0 z-50 mt-1 max-h-56 overflow-y-auto rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface shadow-overlay py-1"
          )}
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-2 text-[13px] text-text-tertiary">
              {emptyMessage}
            </li>
          ) : (
            filtered.map((opt, i) => (
              <li
                key={opt.value}
                id={`combobox-opt-${i}`}
                role="option"
                aria-selected={value === opt.value}
                className={clsx(
                  "px-3 py-1.5 text-[13px] cursor-pointer transition-colors",
                  i === activeIndex && "bg-bg-surface-2",
                  value === opt.value && "text-accent font-medium"
                )}
                onClick={() => {
                  onChange(opt.value);
                  reset();
                }}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <div>{opt.label}</div>
                {opt.description && (
                  <div className="text-[11px] text-text-tertiary">
                    {opt.description}
                  </div>
                )}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
