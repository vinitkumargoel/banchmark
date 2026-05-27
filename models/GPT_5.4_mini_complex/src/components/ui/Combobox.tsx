import { useEffect, useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "./inputs";

export interface ComboboxOption {
  id: string;
  label: string;
  description?: string;
}

export function Combobox({ options, value, onChange, placeholder = "Select...", className }: { options: ComboboxOption[]; value?: string; onChange: (value: string) => void; placeholder?: string; className?: string }): JSX.Element {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = options.find((option) => option.id === value);
  const filtered = useMemo(() => options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase())), [options, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  return <div className={cn("relative", className)}>
    <Input role="combobox" aria-expanded={open} aria-activedescendant={filtered[activeIndex]?.id} aria-controls={listId} value={open ? query : selected?.label ?? query} placeholder={placeholder} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onKeyDown={(event) => {
      if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(filtered.length - 1, index + 1)); }
      if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(0, index - 1)); }
      if (event.key === "Enter" && filtered[activeIndex]) { event.preventDefault(); onChange(filtered[activeIndex].id); setOpen(false); setQuery(""); }
      if (event.key === "Escape") setOpen(false);
    }} />
    {open ? <div id={listId} role="listbox" className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-popover)]">{filtered.length === 0 ? <div className="px-3 py-2 text-sm text-[var(--text-secondary)]">No matches</div> : filtered.map((option, index) => <button key={option.id} id={option.id} role="option" aria-selected={index === activeIndex} className={cn("flex w-full flex-col rounded-[var(--radius-control)] px-3 py-2 text-left text-sm", index === activeIndex ? "bg-[var(--bg-surface-2)]" : "")} onMouseEnter={() => setActiveIndex(index)} onMouseDown={(event) => { event.preventDefault(); onChange(option.id); setOpen(false); setQuery(""); }}>{option.label}<span className="text-xs text-[var(--text-secondary)]">{option.description}</span></button>)}</div> : null}
  </div>;
}
