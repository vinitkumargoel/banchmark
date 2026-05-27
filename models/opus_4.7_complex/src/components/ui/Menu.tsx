// file: src/components/ui/Menu.tsx
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Portal } from "./Portal";
import { useAnchoredPosition, type Placement } from "@/hooks/useAnchoredPosition";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { cn } from "@/lib/cn";

export interface MenuAction {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}
export interface MenuDivider {
  id: string;
  divider: true;
}
export type MenuEntry = MenuAction | MenuDivider;

interface MenuProps {
  anchor: ReactNode;
  items: MenuEntry[];
  placement?: Placement;
  label?: string;
  anchorClassName?: string;
}

const isAction = (e: MenuEntry): e is MenuAction => !("divider" in e);

export function Menu({ anchor, items, placement = "bottom-end", label, anchorClassName }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pos = useAnchoredPosition(anchorRef, floatingRef, open, placement, 6);
  useOnClickOutside([anchorRef, floatingRef], () => setOpen(false), open);

  const actionIdx = items.map((e, i) => (isAction(e) && !e.disabled ? i : -1)).filter((i) => i >= 0);

  useEffect(() => {
    if (open && actionIdx[0] !== undefined) {
      setActive(actionIdx[0]);
      requestAnimationFrame(() => itemRefs.current[actionIdx[0]!]?.focus());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const step = (dir: 1 | -1) => {
    const cur = actionIdx.indexOf(active);
    const next = actionIdx[(cur + dir + actionIdx.length) % actionIdx.length];
    if (next !== undefined) {
      setActive(next);
      itemRefs.current[next]?.focus();
    }
  };

  const close = () => {
    setOpen(false);
    (anchorRef.current?.firstElementChild as HTMLElement | null)?.focus?.();
  };

  return (
    <>
      <span ref={anchorRef} className={cn("inline-flex", anchorClassName)} onClick={() => setOpen((o) => !o)}>
        {anchor}
      </span>
      <Portal>
        <AnimatePresence>
          {open && (
            <motion.div
              ref={floatingRef}
              role="menu"
              aria-label={label}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.12 }}
              style={{ position: "fixed", top: pos.top, left: pos.left, visibility: pos.ready ? "visible" : "hidden" }}
              className="z-[60] min-w-[12rem] rounded-card border border-subtle bg-surface p-1 shadow-pop"
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); step(1); }
                else if (e.key === "ArrowUp") { e.preventDefault(); step(-1); }
                else if (e.key === "Escape") { e.preventDefault(); close(); }
              }}
            >
              {items.map((entry, i) =>
                isAction(entry) ? (
                  <button
                    key={entry.id}
                    ref={(el) => { itemRefs.current[i] = el; }}
                    role="menuitem"
                    type="button"
                    disabled={entry.disabled}
                    tabIndex={i === active ? 0 : -1}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => { entry.onSelect(); close(); }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-control px-2 py-1.5 text-left text-[13px] transition-colors disabled:opacity-40",
                      entry.danger ? "text-danger hover:bg-danger-soft" : "text-primary hover:bg-surface-2",
                      i === active && !entry.disabled && (entry.danger ? "bg-danger-soft" : "bg-surface-2"),
                    )}
                  >
                    {entry.icon && <span className="grid size-4 place-items-center text-current">{entry.icon}</span>}
                    <span className="flex-1 truncate">{entry.label}</span>
                  </button>
                ) : (
                  <div key={entry.id} role="separator" className="my-1 h-px bg-subtle" />
                ),
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
}
