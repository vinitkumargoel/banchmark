// file: src/components/ui/EmptyState.tsx
import { type ReactNode } from "react";
import { type LucideIcon, Inbox } from "lucide-react";
import clsx from "clsx";
import { Button } from "./Button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
  children?: ReactNode;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center py-16 px-4 text-center",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bg-surface-2 mb-4">
        <Icon className="h-6 w-6 text-text-tertiary" />
      </div>
      <h3 className="text-[15px] font-semibold text-text-primary mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-[13px] text-text-secondary max-w-sm mb-4">
          {description}
        </p>
      )}
      {action && (
        <Button size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
