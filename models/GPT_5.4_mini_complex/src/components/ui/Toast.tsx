import { useEffect } from "react";
import { X } from "lucide-react";
import { useUiStore } from "@/stores/useUiStore";
import { Portal } from "./shared";
import { Button } from "./Button";

export function useToast(): { toast: (options: { title: string; description?: string; tone?: "success" | "info" | "warning" | "error" }) => void } {
  const addToast = useUiStore((state) => state.addToast);
  return {
    toast: (options) =>
      addToast({
        id: `${Date.now()}`,
        title: options.title,
        tone: options.tone ?? "info",
        ...(options.description ? { description: options.description } : {}),
      }),
  };
}

export function ToastProvider(): JSX.Element {
  const toasts = useUiStore((state) => state.toasts);
  const dismissToast = useUiStore((state) => state.dismissToast);
  useEffect(() => {
    const timers = toasts.map((toast) => window.setTimeout(() => dismissToast(toast.id), 4000));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [dismissToast, toasts]);
  return <Portal><div className="fixed bottom-4 right-4 z-[60] flex w-[320px] flex-col gap-2">{toasts.map((toast) => <div key={toast.id} role={toast.tone === "warning" || toast.tone === "error" ? "alert" : "status"} className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-popover)]"><div className="flex items-start justify-between gap-3"><div><div className="text-sm font-medium">{toast.title}</div>{toast.description ? <div className="mt-1 text-sm text-[var(--text-secondary)]">{toast.description}</div> : null}</div><Button tone="ghost" size="sm" aria-label="Dismiss toast" onClick={() => dismissToast(toast.id)}><X className="h-4 w-4" /></Button></div></div>)}</div></Portal>;
}
