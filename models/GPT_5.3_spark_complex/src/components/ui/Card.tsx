import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/lib/classNames';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <section
      className={cx(
        'rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]',
        'shadow-[var(--shadow-overlay)]',
        'p-[var(--padding-card,16px)]',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
