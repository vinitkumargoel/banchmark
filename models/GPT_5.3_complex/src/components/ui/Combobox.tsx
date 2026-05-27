import { useMemo, useState } from "react";
import { Input } from "./Input";

interface ComboOption {
  id: string;
  label: string;
}

interface ComboboxProps {
  value: string;
  options: ComboOption[];
  placeholder?: string;
  onSelect: (id: string) => void;
}

export function Combobox({ value, options, placeholder, onSelect }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const filtered = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase())),
    [options, query]
  );
  const active = filtered[activeIndex];
  const selected = options.find((item) => item.id === value)?.label ?? "";
  return (
    <div className="relative">
      <div
        role="combobox"
        aria-expanded={open}
        aria-controls="combo-list"
        aria-activedescendant={active ? `combo-${active.id}` : undefined}
      >
        <Input
          value={open ? query : selected}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
            }
            if (event.key === "ArrowUp") {
              setActiveIndex((prev) => Math.max(prev - 1, 0));
            }
            if (event.key === "Enter" && active) {
              onSelect(active.id);
              setOpen(false);
              setQuery("");
            }
            if (event.key === "Escape") {
              setOpen(false);
            }
          }}
        />
      </div>
      {open && filtered.length > 0 ? (
        <div
          id="combo-list"
          role="listbox"
          className="absolute z-40 mt-1 max-h-56 w-full overflow-auto rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-1"
        >
          {filtered.map((item, index) => (
            <button
              key={item.id}
              id={`combo-${item.id}`}
              type="button"
              role="option"
              aria-selected={value === item.id}
              className={`block w-full rounded-[6px] px-2 py-1.5 text-left text-sm ${index === activeIndex ? "bg-[var(--bg-surface-2)]" : ""}`}
              onMouseDown={(event) => {
                event.preventDefault();
                onSelect(item.id);
                setOpen(false);
                setQuery("");
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
