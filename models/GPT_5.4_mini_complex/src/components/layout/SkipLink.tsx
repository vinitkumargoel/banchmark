export function SkipLink(): JSX.Element {
  return <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-control)] focus:bg-[var(--bg-surface)] focus:px-3 focus:py-2 focus:text-sm focus:shadow-[var(--shadow-popover)]">Skip to content</a>;
}
