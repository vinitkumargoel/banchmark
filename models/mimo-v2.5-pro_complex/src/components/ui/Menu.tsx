import { type ReactNode, useState, useRef, useEffect } from "react";
import clsx from "clsx";

interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
  separator?: boolean;
}

interface MenuProps {
  trigger: ReactNode;
  items: MenuItem[];
  onSelect: (id: string) => void;
  align?: "start" | "end";
}

export function Menu({ trigger, items, onSelect, align = "end" }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
    }
  }, [open]);

  const selectableItems = items.filter((item) => !item.separator && !item.disabled);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % selectableItems.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev <= 0 ? selectableItems.length - 1 : prev - 1
        );
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (selectableItems[activeIndex]) {
          onSelect(selectableItems[activeIndex]!.id);
          setOpen(false);
          setActiveIndex(-1);
        }
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        setActiveIndex(-1);
        break;
    }
  }

  return (
    <div ref={ref} className="relative inline-flex" onKeyDown={handleKeyDown}>
      <div
        onClick={() => {
          setOpen(!open);
          if (!open) setActiveIndex(-1);
        }}
      >
        {trigger}
      </div>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          className={clsx(
            "absolute z-50 top-full mt-1 min-w-[180px]",
            "bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-card)]",
            "shadow-[var(--shadow-overlay)] py-1",
            align === "start" ? "left-0" : "right-0"
          )}
        >
          {items.map((item) => {
            if (item.separator) {
              return (
                <div
                  key={item.id}
                  className="my-1 border-t border-[var(--border-subtle)]"
                />
              );
            }

            const isSelected =
              selectableItems[activeIndex]?.id === item.id;

            return (
              <button
                key={item.id}
                role="menuitem"
                disabled={item.disabled}
                className={clsx(
                  "w-full flex items-center gap-2 px-3 py-1.5 text-sm text-left",
                  "transition-colors duration-100",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  isSelected
                    ? "bg-[var(--bg-surface-2)]"
                    : "hover:bg-[var(--bg-surface-2)]",
                  item.danger
                    ? "text-[var(--danger-fg)]"
                    : "text-[var(--text-primary)]"
                )}
                onClick={() => {
                  onSelect(item.id);
                  setOpen(false);
                  setActiveIndex(-1);
                }}
              >
                {item.icon && (
                  <span className="shrink-0 w-4 h-4 text-[var(--text-tertiary)]">
                    {item.icon}
                  </span>
                )}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
