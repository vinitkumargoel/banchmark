import { ReactNode } from 'react';
import { IconButton } from './IconButton';
import { AlertCircle } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 rounded border border-[var(--border)] bg-[var(--bg-surface)] p-8 text-center text-sm">
      <IconButton aria-label="Empty" label="Empty" className="h-12 w-12 rounded-full bg-[var(--bg-surface-2)]">
        <AlertCircle />
      </IconButton>
      <div className="font-semibold">{title}</div>
      <div className="max-w-md text-[var(--text-secondary)]">{description}</div>
      {action}
    </div>
  );
}

