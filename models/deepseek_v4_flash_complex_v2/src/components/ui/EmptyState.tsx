/* file: src/components/ui/EmptyState.tsx */

import { type ReactNode } from 'react';
import clsx from 'clsx';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={clsx('flex flex-col items-center justify-center py-12 px-4', className)}>
      <div className="text-[var(--text-disabled)] mb-4">
        {icon || <Inbox size={40} strokeWidth={1} />}
      </div>
      <h3 className="text-[14px] font-semibold text-[var(--text-primary)] mb-1">{title}</h3>
      {description && (
        <p className="text-[13px] text-[var(--text-tertiary)] max-w-sm text-center mb-4">{description}</p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
}