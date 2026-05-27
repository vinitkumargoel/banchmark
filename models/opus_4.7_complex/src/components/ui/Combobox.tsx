// file: src/components/ui/Combobox.tsx
import { useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { Portal } from "./Portal";
import { useAnchoredPosition } from "@/hooks/useAnchoredPosition";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { cn } from "@/lib/cn";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  keywords?: string;
}

interface ComboboxProps {
  value: string | null;
  onChange: (value: string) => void;
  options: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  size?: "sm" | "md";
  ariaLabel: string;
  className?: string;
}

export function Combobox({
  value,
  onChange,
  options,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No matches",
  size = "md",
  ariaLabel,
  className,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const pos = useAnchoredPosition(triggerRef, floatingRef, open, "bottom-start", 4);
  useOnClickOutside([triggerRef, floatingRef], () => setOpen(false), open);

  const selected = options.find((o) => o.value === value) ?? null;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => (o.label + " " + (o.keywords ?? "")).toLowerCase().includes(q));
  }, [options, query]);

  const openMenu = () => {
    setQuery("");
    setActive(0);
    setOpen(true);
  };
  const choose = (opt: ComboboxOption) => {
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openMenu())}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-control border border-default bg-surface px-2.5 text-left text-[13px] text-primary transition-colors hover:bg-surface-2",
          size === "sm" ? "h-7" : "h-8",
          className,
        )}
      >
        <span className={cn("flex min-w-0 items-center gap-2 truncate", !selected && "text-tertiary")}>
          {selected?.icon}
          <span className="truncate">{selected?.label ?? placeholder}</span>
        </span>
        <ChevronsUpDown className="size-3.5 shrink-0 text-tertiary" aria-hidden />
      </button>
      {open && (
        <Portal>
          <div
            ref={floatingRef}
            style={{ position: "fixed", top: pos.top, left: pos.left, width: triggerRef.current?.offsetWidth, visibility: pos.ready ? "visible" : "hidden" }}
            className="z-[60] overflow-hidden rounded-card border border-subtle bg-surface shadow-pop"
          >
            <div className="flex items-center gap-2 border-b border-subtle px-2.5">
              <Search className="size-3.5 text-tertiary" aria-hidden />
              <input
                autoFocus
                role="combobox"
                aria-expanded
                aria-controls={listId}
                aria-activedescendant={filtered[active] ? `${listId}-${filtered[active]!.value}` : undefined}
                value={query}
                placeholder={searchPlaceholder}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
                  else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                  else if (e.key === "Enter") { e.preventDefault(); const opt = filtered[active]; if (opt) choose(opt); }
                  else if (e.key === "Escape") { e.preventDefault(); setOpen(false); triggerRef.current?.focus(); }
                }}
                className="h-9 w-full bg-transparent text-[13px] text-primary outline-none placeholder:text-tertiary"
              />
            </div>
            <ul id={listId} role="listbox" aria-label={ariaLabel} className="max-h-64 overflow-y-auto p-1">
              {filtered.length === 0 && <li className="px-2 py-3 text-center text-[13px] text-tertiary">{emptyText}</li>}
              {filtered.map((opt, i) => (
                <li
                  key={opt.value}
                  id={`${listId}-${opt.value}`}
                  role="option"
                  aria-selected={opt.value === value}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(opt)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-control px-2 py-1.5 text-[13px]",
                    i === active ? "bg-surface-2 text-primary" : "text-secondary",
                  )}
                >
                  {opt.icon}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-primary">{opt.label}</span>
                    {opt.description && <span className="block truncate text-[12px] text-tertiary">{opt.description}</span>}
                  </span>
                  {opt.value === value && <Check className="size-3.5 text-accent" aria-hidden />}
                </li>
              ))}
            </ul>
          </div>
        </Portal>
      )}
    </>
  );
}
