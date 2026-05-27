import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

type Item = { label: string; onSelect: () => void };
type Props = { label: string; items: Item[] };

export function Menu({ label, items }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div className="relative" ref={ref}>
      <Button variant="ghost" onClick={() => setOpen((value) => !value)} aria-haspopup="menu">{label}</Button>
      {open ? (
        <div role="menu" className="absolute right-0 z-40 mt-1 min-w-48 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] p-1">
          {items.map((item, index) => (
            <button
              key={item.label}
              role="menuitem"
              type="button"
              onMouseEnter={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") setActive((current) => Math.min(current + 1, items.length - 1));
                if (event.key === "ArrowUp") setActive((current) => Math.max(current - 1, 0));
                if (event.key === "Enter") item.onSelect();
              }}
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
              className={`block w-full rounded px-2 py-1.5 text-left text-sm ${active === index ? "bg-[var(--bg-surface-2)]" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
