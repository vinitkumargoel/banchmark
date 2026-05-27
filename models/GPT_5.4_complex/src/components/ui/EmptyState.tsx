import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  body: string;
  cta?: { label: string; onClick: () => void };
}

export function EmptyState({ icon: Icon, title, body, cta }: EmptyStateProps) {
  return (
    <div className="surface flex flex-col items-center justify-center rounded-[var(--radius-card)] px-6 py-12 text-center">
      <Icon className="mb-3 size-8 text-[var(--text-tertiary)]" />
      <div className="mb-1 text-base font-semibold">{title}</div>
      <p className="mb-4 max-w-md text-sm text-[var(--text-secondary)]">{body}</p>
      {cta ? <Button onClick={cta.onClick}>{cta.label}</Button> : null}
    </div>
  );
}
