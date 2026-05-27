import { ChevronDown, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";

export interface ComboboxOption {
  label: string;
  value: string;
}

interface ComboboxProps {
  value?: string;
  onChange: (value: string) => void;
  options: ComboboxOption[];
  placeholder?: string;
}

export function Combobox({ value, onChange, options, placeholder = "Select…" }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const filtered = useMemo(
    () => options.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    [options, query],
  );
  const current = options.find((item) => item.value === value);

  return (
    <div className="relative">
      <div
        role="combobox"
        aria-expanded={open}
        aria-controls="combobox-listbox"
        aria-activedescendant={filtered[activeIndex]?.value}
        tabIndex={0}
        onClick={() => setOpen((state) => !state)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            setOpen(true);
            setActiveIndex((index) => Math.min(filtered.length - 1, index + 1));
          }
          if (event.key === "ArrowUp") setActiveIndex((index) => Math.max(0, index - 1));
          if (event.key === "Enter" && filtered[activeIndex]) {
            onChange(filtered[activeIndex]!.value);
            setOpen(false);
          }
          if (event.key === "Escape") setOpen(false);
        }}
        className="focus-ring flex h-9 items-center justify-between rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-sm"
      >
        <span className={cn(!current && "text-[var(--text-tertiary)]")}>{current?.label ?? placeholder}</span>
        <ChevronDown className="size-4 text-[var(--text-tertiary)]" />
      </div>
      {open ? (
        <div className="shadow-overlay absolute z-20 mt-1 w-full rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="focus-ring mb-2 h-8 w-full rounded-[var(--radius-control)] border border-[var(--border)] px-2"
            placeholder="Filter…"
          />
          <div id="combobox-listbox" role="listbox" className="max-h-56 overflow-auto">
            {filtered.map((option, index) => (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "focus-ring flex w-full items-center justify-between rounded-[var(--radius-control)] px-2 py-2 text-left text-sm",
                  index === activeIndex && "bg-[var(--bg-surface-2)]",
                )}
              >
                {option.label}
                {option.value === value ? <Check className="size-4" /> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
