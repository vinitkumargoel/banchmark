// file: src/components/ui/Drawer.tsx
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Portal } from "./Portal";
import { IconButton } from "./IconButton";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { cn } from "@/lib/cn";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  /** Header content rendered to the right of the title (badges, owner, …). */
  headerAccessory?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** Panel width in px (detail drawers are ≥ 560). */
  width?: number;
  side?: "right" | "left";
  className?: string;
  ariaLabel?: string;
}

export function Drawer({ open, onClose, title, headerAccessory, children, footer, width = 560, side = "right", className, ariaLabel }: DrawerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(open, ref, onClose);
  useBodyScrollLock(open);
  const fromX = side === "right" ? "100%" : "-100%";

  return (
    <Portal>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50">
            <motion.div
              className="absolute inset-0 bg-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={onClose}
              aria-hidden
            />
            <motion.div
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              aria-label={!title ? ariaLabel : undefined}
              initial={{ x: fromX }}
              animate={{ x: 0 }}
              exit={{ x: fromX }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ width: `min(${width}px, 100vw)` }}
              className={cn(
                "absolute inset-y-0 flex max-w-[100vw] flex-col border-subtle bg-surface",
                side === "right" ? "right-0 border-l" : "left-0 border-r",
                className,
              )}
            >
              {(title || headerAccessory) && (
                <div className="flex items-center justify-between gap-3 border-b border-subtle px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {title && <h2 id={titleId} className="truncate text-sm font-semibold text-primary">{title}</h2>}
                    {headerAccessory}
                  </div>
                  <IconButton aria-label="Close panel" size="sm" icon={<X className="size-4" />} onClick={onClose} />
                </div>
              )}
              <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
              {footer && <div className="border-t border-subtle px-4 py-3">{footer}</div>}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Portal>
  );
}
