interface KbdHintProps {
  keys: string;
}

export function KbdHint({ keys }: KbdHintProps) {
  return (
    <kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 text-xs tabular">
      {keys}
    </kbd>
  );
}
