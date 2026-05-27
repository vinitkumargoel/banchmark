// file: src/components/ui/Tabs.tsx
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabItem {
  value: string;
  label: ReactNode;
  count?: number;
  icon?: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  variant?: "underline" | "segmented";
  label?: string;
  className?: string;
}

export function Tabs({ items, value, onChange, variant = "underline", label, className }: TabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = (idx + dir + items.length) % items.length;
    const target = items[next];
    if (target) {
      onChange(target.value);
      refs.current[next]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        variant === "underline"
          ? "flex items-center gap-1 border-b border-subtle"
          : "inline-flex items-center gap-0.5 rounded-control border border-default bg-surface-2 p-0.5",
        className,
      )}
    >
      {items.map((item, idx) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => { refs.current[idx] = el; }}
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(e) => onKeyDown(e, idx)}
            className={cn(
              "inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium transition-colors",
              variant === "underline"
                ? cn(
                    "-mb-px border-b-2 px-2.5 py-2",
                    active ? "border-accent text-primary" : "border-transparent text-secondary hover:text-primary",
                  )
                : cn(
                    "rounded-[5px] px-2.5 py-1",
                    active ? "bg-surface text-primary shadow-pop" : "text-secondary hover:text-primary",
                  ),
            )}
          >
            {item.icon}
            {item.label}
            {item.count !== undefined && (
              <span className={cn("tnum rounded-chip px-1 text-[11px]", active ? "bg-surface-2 text-secondary" : "text-tertiary")}>
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
