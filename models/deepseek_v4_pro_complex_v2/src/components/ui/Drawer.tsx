// file: src/components/ui/Drawer.tsx
import { useRef, useEffect, useCallback, type ReactNode, type FC } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { X } from "lucide-react";
import { useFocusTrap } from "../../hooks/useFocusTrap";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  width?: number;
  className?: string;
}

export const Drawer: FC<DrawerProps> = ({
  open,
  onClose,
  title,
  children,
  width = 560,
  className,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(drawerRef, open);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, handleKey]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        className="fixed inset-0 bg-[var(--bg-overlay)]"
        style={{ animation: "fadeIn 150ms ease" }}
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "drawer-title" : undefined}
        className={clsx(
          "relative z-10 h-full overflow-y-auto border-l border-border-subtle bg-bg-surface shadow-overlay",
          className
        )}
        style={{
          width: `${width}px`,
          maxWidth: "100vw",
          animation: "drawerSlideIn 200ms ease",
        }}
      >
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle sticky top-0 bg-bg-surface z-10">
            <h2
              id="drawer-title"
              className="text-[16px] font-semibold text-text-primary"
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="rounded-[var(--radius-input)] p-1 text-text-tertiary hover:text-text-secondary hover:bg-bg-surface-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>,
    document.body
  );
};
