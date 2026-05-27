import clsx from 'clsx';

interface KbdHintProps {
  keys: string[];
  className?: string;
}

export function KbdHint({ keys, className }: KbdHintProps) {
  return (
    <span className={clsx('inline-flex items-center gap-0.5', className)}>
      {keys.map((key) => (
        <kbd
          key={key}
          className={clsx(
            'inline-flex items-center justify-center min-w-[20px] h-5 px-1',
            'rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface-2)]',
            'text-[10px] font-mono font-medium text-[var(--text-tertiary)]',
          )}
        >
          {key}
        </kbd>
      ))}
    </span>
  );
}
