interface KbdHintProps {
  keys: string[];
}

export function KbdHint({ keys }: KbdHintProps) {
  return (
    <span className="inline-flex gap-1">
      {keys.map((key) => (
        <kbd
          key={key}
          className="rounded border border-[var(--border)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 text-xs"
        >
          {key}
        </kbd>
      ))}
    </span>
  );
}
