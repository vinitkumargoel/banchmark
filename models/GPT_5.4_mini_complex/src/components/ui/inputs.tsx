import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const base = "w-full rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]";

export function Input(props: InputHTMLAttributes<HTMLInputElement>): JSX.Element {
  return <input {...props} className={cn(base, "h-9", props.className)} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>): JSX.Element {
  return <textarea {...props} className={cn(base, "min-h-24 py-2", props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>): JSX.Element {
  return <select {...props} className={cn(base, "h-9", props.className)} />;
}

export function Checkbox(props: InputHTMLAttributes<HTMLInputElement>): JSX.Element {
  return <input type="checkbox" {...props} className={cn("h-4 w-4 rounded border-[var(--border)] text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]", props.className)} />;
}

export function Switch({ checked, onChange, ...props }: InputHTMLAttributes<HTMLInputElement>): JSX.Element {
  return <label className="inline-flex items-center gap-2"><input type="checkbox" checked={checked} onChange={onChange} className="sr-only" {...props} /><span className={cn("relative inline-flex h-5 w-9 rounded-full border transition-colors", checked ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--border)] bg-[var(--bg-surface-2)]")}><span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-[var(--bg-surface)] transition-transform", checked ? "translate-x-4" : "translate-x-0.5")} /></span></label>;
}
