// file: src/components/layout/PageHeader.tsx
import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  /** Secondary row beneath the title (filter bar, tabs). */
  children?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, actions, children, className }: PageHeaderProps) {
  return (
    <div className={cn("border-b border-subtle bg-app/80 px-4 pt-4 sm:px-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3">
        <div className="min-w-0">
          <h1 className="text-[22px] font-semibold leading-tight text-primary">{title}</h1>
          {description && <p className="mt-0.5 text-[13px] text-secondary">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
