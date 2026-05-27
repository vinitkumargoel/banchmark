// file: src/components/ui/Toast.tsx
import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
  type FC,
} from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from "lucide-react";

type ToastVariant = "success" | "info" | "warning" | "error";

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toasts: Toast[];
  addToast: (message: string, variant?: ToastVariant) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export const ToastProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, variant: ToastVariant = "info") => {
      const id = Math.random().toString(36).slice(2, 9);
      setToasts((prev) => {
        const next = [...prev, { id, message, variant }];
        return next.length > 3 ? next.slice(-3) : next;
      });
      setTimeout(() => removeToast(id), 4000);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      {createPortal(
        <div
          aria-live="polite"
          className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2"
        >
          {toasts.map((toast) => {
            const Icon =
              toast.variant === "success"
                ? CheckCircle
                : toast.variant === "warning"
                ? AlertTriangle
                : toast.variant === "error"
                ? AlertCircle
                : Info;

            const bgMap: Record<ToastVariant, string> = {
              success: "bg-[var(--success-bg)] text-[var(--success-fg)]",
              info: "bg-[var(--info-bg)] text-[var(--info-fg)]",
              warning: "bg-[var(--warning-bg)] text-[var(--warning-fg)]",
              error: "bg-[var(--danger-bg)] text-[var(--danger-fg)]",
            };

            return (
              <div
                key={toast.id}
                role={toast.variant === "error" || toast.variant === "warning" ? "alert" : "status"}
                className={clsx(
                  "flex items-center gap-2 rounded-[var(--radius-card)] border px-3 py-2 shadow-overlay text-[13px] font-medium min-w-[280px] max-w-[400px]",
                  bgMap[toast.variant],
                  "border-current/20",
                  "animate-slide-up"
                )}
                style={{ animation: "slideUp 200ms ease" }}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span className="flex-1">{toast.message}</span>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="flex-shrink-0 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10"
                  aria-label="Dismiss"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
};
