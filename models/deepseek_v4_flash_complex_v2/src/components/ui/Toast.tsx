/* file: src/components/ui/Toast.tsx */

import { X, CheckCircle, Info, AlertTriangle, AlertCircle } from 'lucide-react';
import { useUiStore, type Toast as ToastType } from '../../stores/uiStore.ts';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const iconMap = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
};

const colorMap = {
  success: 'border-l-[var(--success-fg)]',
  info: 'border-l-[var(--info-fg)]',
  warning: 'border-l-[var(--warning-fg)]',
  error: 'border-l-[var(--danger-fg)]',
};

function ToastItem({ toast, onDismiss }: { toast: ToastType; onDismiss: (id: string) => void }) {
  const Icon = iconMap[toast.variant];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      role={toast.variant === 'warning' || toast.variant === 'error' ? 'alert' : 'status'}
      className={clsx(
        'flex items-start gap-2.5 w-[360px] bg-[var(--bg-surface)] border border-[var(--border)] radius-card shadow-overlay p-3 border-l-4',
        colorMap[toast.variant],
      )}
    >
      <Icon size={16} className="mt-0.5 flex-shrink-0 text-[var(--text-secondary)]" />
      <p className="flex-1 text-[13px] text-[var(--text-primary)]">{toast.message}</p>
      <button onClick={() => onDismiss(toast.id)} className="p-0.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]" aria-label="Dismiss">
        <X size={14} />
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const { toasts, removeToast } = useUiStore();
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem toast={t} onDismiss={removeToast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// Helper hook
export function useToast() {
  const addToast = useUiStore((s) => s.addToast);
  return {
    success: (message: string) => addToast({ variant: 'success', message }),
    info: (message: string) => addToast({ variant: 'info', message }),
    warning: (message: string) => addToast({ variant: 'warning', message }),
    error: (message: string) => addToast({ variant: 'error', message }),
  };
}