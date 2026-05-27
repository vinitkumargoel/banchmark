import { type KeyboardEvent, useState, useRef } from 'react';

interface MenuItem {
  id: string;
  label: string;
}

interface MenuProps {
  items: MenuItem[];
  onSelect: (item: MenuItem) => void;
}

export function Menu({ items, onSelect }: MenuProps) {
  const [active, setActive] = useState(0);
  const list = useRef(items);
  list.current = items;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((prev) => (prev + 1) % list.current.length);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((prev) => (prev === 0 ? list.current.length - 1 : prev - 1));
    }
    if (event.key === 'Enter') {
      const item = list.current[active];
      if (item) {
        onSelect(item);
      }
    }
  };

  return (
    <div
      className="w-56 rounded border border-[var(--border)] bg-[var(--bg-surface)] p-1"
      onKeyDown={onKeyDown}
    >
      {items.map((item, index) => (
        <button
          key={item.id}
          onMouseEnter={() => setActive(index)}
          onClick={() => onSelect(item)}
          className={
            index === active
              ? 'w-full rounded bg-[var(--bg-surface-2)] p-2 text-left'
              : 'w-full rounded p-2 text-left'
          }
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
