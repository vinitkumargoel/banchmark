import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useUiStore, type ToastKind } from "../../stores/ui";
import { Badge } from "./Badge";

export function ToastProvider() {
  const toasts = useUiStore((state) => state.toasts);
  const dismiss = useUiStore((state) => state.dismissToast);
  return (
    <div className="fixed bottom-4 right-4 z-[70] grid gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} id={toast.id} kind={toast.kind} title={toast.title} body={toast.body} dismiss={dismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ id, kind, title, body, dismiss }: { id: string; kind: ToastKind; title: string; body: string | undefined; dismiss: (id: string) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => dismiss(id), 4000);
    return () => window.clearTimeout(timer);
  }, [dismiss, id]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role={kind === "warning" || kind === "error" ? "alert" : "status"}
      className="w-80 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] p-3 shadow-[0_1px_2px_rgb(0_0_0_/_0.04)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2"><Badge tone={tone(kind)}>{kind}</Badge><strong>{title}</strong></div>
          {body ? <p className="mt-1 text-sm text-[var(--text-secondary)]">{body}</p> : null}
        </div>
        <button type="button" className="text-[var(--text-tertiary)]" onClick={() => dismiss(id)}>Close</button>
      </div>
    </motion.div>
  );
}

function tone(kind: ToastKind): "success" | "info" | "warning" | "danger" {
  if (kind === "error") return "danger";
  return kind;
}
