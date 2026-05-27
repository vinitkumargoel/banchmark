import { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import { ChevronDown, Check } from "lucide-react";

interface ComboboxOption {
  value: string;
  label: string;
}

interface ComboboxProps {
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
}

export function Combobox({
  options,
  value,
  onChange,
  placeholder = "Select…",
  label,
  className,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const filtered = query
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open && activeIndex >= 0 && listRef.current) {
      const el = listRef.current.children[activeIndex] as HTMLElement | undefined;
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, open]);

  function handleKeyDown(e: React.KeyboardEvent) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) {
          setOpen(true);
          setActiveIndex(0);
        } else {
          setActiveIndex((prev) =>
            prev < filtered.length - 1 ? prev + 1 : prev
          );
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
        break;
      case "Enter":
        e.preventDefault();
        if (open && filtered[activeIndex]) {
          onChange(filtered[activeIndex]!.value);
          setOpen(false);
          setQuery("");
        } else {
          setOpen(true);
        }
        break;
      case "Escape":
        setOpen(false);
        setQuery("");
        break;
    }
  }

  const listId = "combobox-list-" + (label?.replace(/\s+/g, "-").toLowerCase() ?? "default");

  return (
    <div ref={ref} className={clsx("relative", className)}>
      {label && (
        <label className="block text-xs font-medium text-[var(--text-secondary)] uppercase tracking-[0.06em] mb-1">
          {label}
        </label>
      )}
      <div
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        aria-controls={listId}
        className={clsx(
          "flex items-center h-8 px-3 gap-2 rounded-[var(--radius-input)]",
          "bg-[var(--bg-surface)] border border-[var(--border)]",
          "cursor-pointer",
          "focus-within:outline-2 focus-within:outline-offset-0 focus-within:outline-[var(--focus-ring)]"
        )}
        onClick={() => {
          setOpen(!open);
          if (!open) {
            setTimeout(() => inputRef.current?.focus(), 0);
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <input
          ref={inputRef}
          className="flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)]"
          placeholder={selectedOption?.label ?? placeholder}
          value={open ? query : selectedOption?.label ?? ""}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onFocus={() => setOpen(true)}
        />
        <ChevronDown className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
      </div>
      {open && filtered.length > 0 && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className={clsx(
            "absolute z-50 w-full mt-1 max-h-[200px] overflow-y-auto",
            "bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-card)]",
            "shadow-[var(--shadow-overlay)] py-1"
          )}
        >
          {filtered.map((opt, i) => (
            <li
              key={opt.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={opt.value === value}
              className={clsx(
                "flex items-center gap-2 px-3 py-1.5 text-sm cursor-pointer",
                "transition-colors duration-100",
                i === activeIndex
                  ? "bg-[var(--bg-surface-2)]"
                  : "hover:bg-[var(--bg-surface-2)]",
                opt.value === value && "font-medium"
              )}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
                setQuery("");
              }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <Check
                className={clsx(
                  "w-4 h-4 shrink-0",
                  opt.value === value ? "opacity-100" : "opacity-0"
                )}
              />
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
