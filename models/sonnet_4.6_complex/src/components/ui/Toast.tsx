import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from "lucide-react";
import { clsx } from "clsx";
import { useUiStore } from "../../stores/uiStore";
import type { Toast as ToastType } from "../../stores/uiStore";
import { AnimatePresence, motion } from "framer-motion";

const ICONS = {
  default: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  danger: AlertCircle,
};

const VARIANT_STYLES: Record<ToastType["variant"], string> = {
  default: "bg-[var(--bg-surface)] border-[var(--border)]",
  success: "bg-[var(--success-bg)] border-[var(--success-fg)]/20",
  warning: "bg-[var(--warning-bg)] border-[var(--warning-fg)]/20",
  danger: "bg-[var(--danger-bg)] border-[var(--danger-fg)]/20",
};

const ICON_STYLES: Record<ToastType["variant"], string> = {
  default: "text-[var(--text-tertiary)]",
  success: "text-[var(--success-fg)]",
  warning: "text-[var(--warning-fg)]",
  danger: "text-[var(--danger-fg)]",
};

function ToastItem({ toast }: { toast: ToastType }) {
  const dismissToast = useUiStore((s) => s.dismissToast);
  const Icon = ICONS[toast.variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.2 }}
      role={toast.variant === "danger" ? "alert" : "status"}
      aria-live={toast.variant === "danger" ? "assertive" : "polite"}
      className={clsx(
        "flex items-start gap-3 px-4 py-3 rounded-[8px] border w-[360px] max-w-full",
        VARIANT_STYLES[toast.variant]
      )}
    >
      <Icon size={16} className={clsx("mt-0.5 shrink-0", ICON_STYLES[toast.variant])} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--text-primary)]">{toast.title}</p>
        {toast.description && (
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">{toast.description}</p>
        )}
      </div>
      <button
        onClick={() => dismissToast(toast.id)}
        aria-label="Dismiss"
        className="shrink-0 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}

export function ToastProvider() {
  const toasts = useUiStore((s) => s.toasts);

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 items-end pointer-events-none"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <ToastItem toast={toast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function useToast() {
  return useUiStore((s) => s.addToast);
}
