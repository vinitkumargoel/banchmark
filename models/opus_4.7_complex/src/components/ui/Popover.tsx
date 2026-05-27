// file: src/components/ui/Popover.tsx
import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Portal } from "./Portal";
import { useAnchoredPosition, type Placement } from "@/hooks/useAnchoredPosition";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { cn } from "@/lib/cn";

interface PopoverProps {
  anchor: ReactNode;
  children: ReactNode | ((ctx: { close: () => void }) => ReactNode);
  placement?: Placement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  panelClassName?: string;
  anchorClassName?: string;
}

export function Popover({ anchor, children, placement = "bottom-end", open, onOpenChange, panelClassName, anchorClassName }: PopoverProps) {
  const [internal, setInternal] = useState(false);
  const isOpen = open ?? internal;
  const setOpen = (v: boolean) => {
    setInternal(v);
    onOpenChange?.(v);
  };
  const anchorRef = useRef<HTMLSpanElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);
  const pos = useAnchoredPosition(anchorRef, floatingRef, isOpen, placement, 6);
  useOnClickOutside([anchorRef, floatingRef], () => setOpen(false), isOpen);

  return (
    <>
      <span
        ref={anchorRef}
        className={cn("inline-flex", anchorClassName)}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        {anchor}
      </span>
      <Portal>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={floatingRef}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.12 }}
              style={{ position: "fixed", top: pos.top, left: pos.left, visibility: pos.ready ? "visible" : "hidden" }}
              className={cn("z-[60] min-w-[12rem] rounded-card border border-subtle bg-surface p-1 shadow-pop", panelClassName)}
            >
              {typeof children === "function" ? children({ close: () => setOpen(false) }) : children}
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
}
