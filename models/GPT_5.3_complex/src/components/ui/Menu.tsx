import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface MenuItem {
  id: string;
  label: string;
  onSelect: () => void;
}

interface MenuProps {
  trigger: ReactNode;
  items: MenuItem[];
}

export function Menu({ trigger, items }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (!open) return;
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowDown") setActive((prev) => (prev + 1) % items.length);
      if (event.key === "ArrowUp") setActive((prev) => (prev - 1 + items.length) % items.length);
      if (event.key === "Enter") {
        items[active]?.onSelect();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, items, open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((prev) => !prev)}>
        {trigger}
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-40 mt-2 min-w-44 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-1">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
              className={`block w-full rounded-[6px] px-2 py-1.5 text-left text-sm ${
                index === active ? "bg-[var(--bg-surface-2)]" : ""
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
