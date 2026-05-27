import { CircleSlash2 } from "lucide-react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  body: string;
  cta?: { label: string; onClick: () => void };
}

export function EmptyState({ title, body, cta }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[8px] border border-dashed border-[var(--border)] p-10 text-center">
      <CircleSlash2 className="mb-3 h-7 w-7 text-[var(--text-tertiary)]" />
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-[var(--text-secondary)]">{body}</p>
      {cta ? (
        <Button className="mt-4" onClick={cta.onClick}>
          {cta.label}
        </Button>
      ) : null}
    </div>
  );
}
