import { createContext, ReactNode, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { NotificationType } from '@/types/domain';

export interface ToastMessage {
  id: string;
  message: string;
  type: NotificationType;
}

interface ToastContextType {
  showToast: (message: string, type?: NotificationType) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: NotificationType = 'info') => {
    const next: ToastMessage = { id: `toast-${Date.now()}-${Math.random()}`, message, type };
    setToasts((prev) => [...prev, next].slice(-3));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== next.id));
    }, 4000);
  };

  const role = (type: NotificationType) => (type === 'warning' || type === 'error' ? 'alert' : 'status');

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {createPortal(
        <div className="pointer-events-none fixed bottom-4 right-4 z-[120] flex flex-col gap-2">
          <AnimatePresence>
            {toasts.map((toast) => (
              <motion.div
                key={toast.id}
                role={role(toast.type)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto min-w-56 rounded border border-[var(--border)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-overlay)]"
              >
                {toast.message}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const value = useContext(ToastContext);
  const fallback = useMemo(
    () => ({
      showToast: (_message: string, _type?: NotificationType) => {
        return;
      },
    }),
    [],
  );
  return value ?? fallback;
}
