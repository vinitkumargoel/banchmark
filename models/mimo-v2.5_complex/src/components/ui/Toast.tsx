import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import clsx from 'clsx';
import { useUiStore } from '../../stores/useUiStore';

const icons = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  error: XCircle,
} as const;

const roles = {
  success: 'status',
  info: 'status',
  warning: 'alert',
  error: 'alert',
} as const;

const colorClasses = {
  success: 'border-[var(--success-fg)]/30 bg-[var(--success-bg)] text-[var(--success-fg)]',
  info: 'border-[var(--info-fg)]/30 bg-[var(--info-bg)] text-[var(--info-fg)]',
  warning: 'border-[var(--warning-fg)]/30 bg-[var(--warning-bg)] text-[var(--warning-fg)]',
  error: 'border-[var(--danger-fg)]/30 bg-[var(--danger-bg)] text-[var(--danger-fg)]',
} as const;

export function ToastContainer() {
  const toasts = useUiStore((s) => s.toasts);
  const removeToast = useUiStore((s) => s.removeToast);

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.slice(0, 3).map((toast) => {
          const Icon = icons[toast.variant];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              role={roles[toast.variant]}
              className={clsx(
                'pointer-events-auto flex items-center gap-2 rounded-lg border px-3 py-2',
                'text-[13px] font-medium shadow-[var(--shadow-overlay)] min-w-[280px] max-w-[400px]',
                colorClasses[toast.variant],
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1">{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 opacity-60 hover:opacity-100"
                aria-label="Dismiss"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
