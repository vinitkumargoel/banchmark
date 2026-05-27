// file: src/components/ui/Popover.tsx
import {
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type FC,
} from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { useFocusTrap } from "../../hooks/useFocusTrap";

interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right" | "center";
  side?: "bottom" | "top";
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const Popover: FC<PopoverProps> = ({
  trigger,
  children,
  align = "left",
  side = "bottom",
  className,
  open: controlledOpen,
  onOpenChange,
}) => {
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? controlledOpen : internalOpen;

  const setOpen = (v: boolean) => {
    if (!isControlled) setInternalOpen(v);
    onOpenChange?.(v);
  };

  const triggerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useFocusTrap(popupRef, open);

  useEffect(() => {
    if (!open || !triggerRef.current) return;

    function updatePos() {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      let x = rect.left;
      let y = side === "top" ? rect.top : rect.bottom + 4;

      if (align === "right") x = rect.right;
      else if (align === "center") x = rect.left + rect.width / 2;

      setPos({ x, y });
    }

    updatePos();
    window.addEventListener("resize", updatePos);
    window.addEventListener("scroll", updatePos, true);

    function handleClick(e: MouseEvent) {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.querySelector("button")?.focus();
      }
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("resize", updatePos);
      window.removeEventListener("scroll", updatePos, true);
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, align, side, setOpen]);

  return (
    <>
      <div ref={triggerRef} onClick={() => setOpen(!open)} className="inline-flex">
        {trigger}
      </div>
      {open &&
        createPortal(
          <div
            ref={popupRef}
            className={clsx(
              "fixed z-40 rounded-[var(--radius-card)] border border-border-subtle bg-bg-surface shadow-overlay",
              "min-w-[180px]",
              className
            )}
            style={{
              left: pos.x,
              top: pos.y,
              transform:
                align === "center" ? "translateX(-50%)" : undefined,
            }}
          >
            {children}
          </div>,
          document.body
        )}
    </>
  );
};
