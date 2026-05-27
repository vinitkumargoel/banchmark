// file: src/components/ui/Dialog.tsx
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Portal } from "./Portal";
import { IconButton } from "./IconButton";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { cn } from "@/lib/cn";

type DialogSize = "sm" | "md" | "lg" | "xl";

const SIZE: Record<DialogSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-2xl",
};

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: DialogSize;
  /** Hide the default close button (e.g. for required confirmations). */
  hideClose?: boolean;
  className?: string;
}

export function Dialog({ open, onClose, title, description, children, footer, size = "md", hideClose = false, className }: DialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  useFocusTrap(open, ref, onClose);
  useBodyScrollLock(open);

  return (
    <Portal>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center">
            <motion.div
              className="fixed inset-0 bg-overlay"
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
              aria-describedby={description ? descId : undefined}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={cn("relative z-10 my-auto w-full rounded-modal border border-subtle bg-surface shadow-pop", SIZE[size], className)}
            >
              {(title || !hideClose) && (
                <div className="flex items-start justify-between gap-4 px-5 pb-2 pt-4">
                  <div className="min-w-0">
                    {title && <h2 id={titleId} className="text-[15px] font-semibold text-primary">{title}</h2>}
                    {description && <p id={descId} className="mt-1 text-[13px] text-secondary">{description}</p>}
                  </div>
                  {!hideClose && <IconButton aria-label="Close dialog" size="sm" icon={<X className="size-4" />} onClick={onClose} />}
                </div>
              )}
              {children && <div className="px-5 py-3">{children}</div>}
              {footer && <div className="flex items-center justify-end gap-2 border-t border-subtle px-5 py-3">{footer}</div>}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Portal>
  );
}
