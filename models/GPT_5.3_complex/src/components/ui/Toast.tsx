import { AnimatePresence, motion } from "framer-motion";
import { createContext, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import { useReducedMotion } from "../../hooks";
import { useUiStore } from "../../stores";

const ToastContext = createContext<{
  push: (input: { title: string; message: string; variant: "success" | "info" | "warning" | "error" }) => void;
} | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const toasts = useUiStore((state) => state.toasts);
  const addToast = useUiStore((state) => state.addToast);
  const dismiss = useUiStore((state) => state.dismissToast);
  const reduced = useReducedMotion();

  useEffect(() => {
    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        dismiss(toast.id);
      }, 4000)
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [dismiss, toasts]);

  return (
    <ToastContext.Provider value={{ push: addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              role={toast.variant === "warning" || toast.variant === "error" ? "alert" : "status"}
              className="w-72 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-overlay)]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
            >
              <div className="text-sm font-semibold">{toast.title}</div>
              <div className="text-sm text-[var(--text-secondary)]">{toast.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return context;
}
