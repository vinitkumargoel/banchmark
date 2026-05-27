// file: src/stores/toastStore.ts
import { create } from "zustand";

export type ToastVariant = "success" | "info" | "warning" | "error";

export interface Toast {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
}

interface ToastState {
  toasts: Toast[];
  push: (toast: Omit<Toast, "id">) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

let counter = 0;
const nextId = (): string => `toast-${Date.now()}-${counter++}`;

/** Toast queue. Viewport renders the latest 3 (see ui/Toast.tsx). */
export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) => {
    const id = nextId();
    set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
    return id;
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  clear: () => set({ toasts: [] }),
}));

export interface ToastApi {
  show: (toast: Omit<Toast, "id">) => string;
  success: (title: string, description?: string) => string;
  info: (title: string, description?: string) => string;
  warning: (title: string, description?: string) => string;
  error: (title: string, description?: string) => string;
  dismiss: (id: string) => void;
}

/** Imperative toast helper usable from event handlers and store actions. */
export function useToast(): ToastApi {
  const push = useToastStore((s) => s.push);
  const dismiss = useToastStore((s) => s.dismiss);
  const make =
    (variant: ToastVariant) =>
    (title: string, description?: string): string =>
      push(description === undefined ? { variant, title } : { variant, title, description });
  return {
    show: push,
    success: make("success"),
    info: make("info"),
    warning: make("warning"),
    error: make("error"),
    dismiss,
  };
}
