interface StatusDotProps {
  tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}

export function StatusDot({ tone }: StatusDotProps) {
  const color =
    tone === 'success'
      ? 'var(--success-fg)'
      : tone === 'warning'
        ? 'var(--warning-fg)'
        : tone === 'danger'
          ? 'var(--danger-fg)'
          : tone === 'info'
            ? 'var(--info-fg)'
            : 'var(--text-secondary)';
  return <span style={{ backgroundColor: color }} className="inline-block h-2 w-2 rounded-full" />;
}
