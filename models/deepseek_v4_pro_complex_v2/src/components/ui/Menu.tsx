// file: src/components/ui/Menu.tsx
import { useState, useRef, useEffect, useCallback, type ReactNode } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

interface MenuProps {
  trigger: ReactNode;
  items: MenuItem[];
  align?: "left" | "right";
  className?: string;
}

export function Menu({
  trigger,
  items,
  align = "left",
  className,
}: MenuProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    setPos({
      x: align === "right" ? rect.right : rect.left,
      y: rect.bottom + 4,
    });

    function handleClick(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, align]);

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
    triggerRef.current?.querySelector("button")?.focus();
  }, []);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;
      const nonDisabled = items
        .map((item, i) => (item.disabled ? -1 : i))
        .filter((i) => i !== -1);

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((prev) => {
            const next = nonDisabled.findIndex((i) => i > prev);
            return next >= 0 ? nonDisabled[next]! : nonDisabled[0] ?? -1;
          });
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((prev) => {
            const reversed = [...nonDisabled].reverse();
            const next = reversed.findIndex((i) => i < prev);
            return next >= 0 ? reversed[next]! : reversed[0] ?? -1;
          });
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          if (activeIndex >= 0 && items[activeIndex]?.onClick) {
            items[activeIndex].onClick();
            close();
          }
          break;
        case "Escape":
          e.preventDefault();
          close();
          break;
      }
    },
    [open, items, activeIndex, close]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <>
      <div
        ref={triggerRef}
        onClick={() => setOpen(!open)}
        className="inline-flex"
      >
        {trigger}
      </div>
      {open &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            className={clsx(
              "fixed z-50 rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface shadow-overlay py-1 min-w-[160px]",
              className
            )}
            style={{ left: pos.x, top: pos.y }}
          >
            {items.map((item, i) => (
              <button
                key={item.id}
                role="menuitem"
                disabled={item.disabled}
                className={clsx(
                  "flex items-center gap-2 w-full px-3 py-1.5 text-left text-[13px] transition-colors",
                  i === activeIndex && "bg-bg-surface-2",
                  item.danger && "text-[var(--danger-fg)] hover:bg-[var(--danger-bg)]",
                  !item.danger && !item.disabled && "text-text-primary hover:bg-bg-surface-2",
                  item.disabled && "text-text-disabled cursor-not-allowed"
                )}
                onClick={() => {
                  item.onClick?.();
                  close();
                }}
                onMouseEnter={() => setActiveIndex(i)}
              >
                {item.icon && (
                  <span className="flex h-4 w-4 items-center justify-center">
                    {item.icon}
                  </span>
                )}
                {item.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
