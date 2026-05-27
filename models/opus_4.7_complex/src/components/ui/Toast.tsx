// file: src/components/ui/Toast.tsx
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";
import { useToastStore, type Toast, type ToastVariant } from "@/stores/toastStore";
import { Portal } from "./Portal";
import { cn } from "@/lib/cn";

const META: Record<ToastVariant, { icon: typeof Info; tone: string; role: "status" | "alert" }> = {
  success: { icon: CheckCircle2, tone: "text-success", role: "status" },
  info: { icon: Info, tone: "text-info", role: "status" },
  warning: { icon: AlertTriangle, tone: "text-warning", role: "alert" },
  error: { icon: XCircle, tone: "text-danger", role: "alert" },
};

function ToastCard({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
  const meta = META[toast.variant];
  const Icon = meta.icon;
  useEffect(() => {
    const t = window.setTimeout(() => onDismiss(toast.id), 4000);
    return () => window.clearTimeout(t);
  }, [toast.id, onDismiss]);

  return (
    <motion.div
      layout
      role={meta.role}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-auto flex w-80 items-start gap-2.5 rounded-card border border-subtle bg-surface p-3 shadow-pop"
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", meta.tone)} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium text-primary">{toast.title}</p>
        {toast.description && <p className="mt-0.5 text-[12px] text-secondary">{toast.description}</p>}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
        className="grid size-5 shrink-0 place-items-center rounded text-tertiary hover:text-primary"
      >
        <X className="size-3.5" />
      </button>
    </motion.div>
  );
}

/** Bottom-right toast viewport. Shows the most recent 3. Mount once at app root. */
export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);
  const visible = toasts.slice(-3);

  return (
    <Portal>
      <div className="pointer-events-none fixed bottom-4 right-4 z-[80] flex flex-col items-end gap-2" aria-live="polite">
        <AnimatePresence initial={false}>
          {visible.map((t) => (
            <ToastCard key={t.id} toast={t} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </Portal>
  );
}
