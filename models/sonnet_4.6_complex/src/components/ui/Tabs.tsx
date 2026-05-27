import type { ReactNode, KeyboardEvent } from "react";
import { clsx } from "clsx";
import { useRef } from "react";

export interface Tab {
  id: string;
  label: ReactNode;
  count?: number | undefined;
  disabled?: boolean | undefined;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  size?: "sm" | "md";
}

export function Tabs({ tabs, activeTab, onChange, className, size = "md" }: TabsProps) {
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const enabled = tabs.filter((t) => !t.disabled);
    const currentIndex = enabled.findIndex((t) => t.id === activeTab);

    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = enabled[(currentIndex + dir + enabled.length) % enabled.length];
      if (next) {
        onChange(next.id);
        tabRefs.current.get(next.id)?.focus();
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = enabled[0];
      if (first) { onChange(first.id); tabRefs.current.get(first.id)?.focus(); }
    } else if (e.key === "End") {
      e.preventDefault();
      const last = enabled[enabled.length - 1];
      if (last) { onChange(last.id); tabRefs.current.get(last.id)?.focus(); }
    }
  }

  return (
    <div
      role="tablist"
      className={clsx(
        "flex border-b border-[var(--border-subtle)]",
        className
      )}
      onKeyDown={handleKeyDown}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          ref={(el) => {
            if (el) tabRefs.current.set(tab.id, el);
            else tabRefs.current.delete(tab.id);
          }}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`panel-${tab.id}`}
          id={`tab-${tab.id}`}
          disabled={tab.disabled}
          tabIndex={activeTab === tab.id ? 0 : -1}
          onClick={() => onChange(tab.id)}
          className={clsx(
            "flex items-center gap-1.5 font-medium transition-colors duration-100 border-b-2 -mb-px whitespace-nowrap",
            "focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-2",
            "disabled:opacity-40 disabled:cursor-not-allowed",
            size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm",
            activeTab === tab.id
              ? "text-[var(--text-primary)] border-[var(--accent)]"
              : "text-[var(--text-tertiary)] border-transparent hover:text-[var(--text-secondary)]"
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={clsx(
                "text-xs rounded-full px-1.5 py-px font-medium",
                activeTab === tab.id
                  ? "bg-[var(--bg-surface-2)] text-[var(--text-secondary)]"
                  : "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]"
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

interface TabPanelProps {
  id: string;
  activeTab: string;
  children: ReactNode;
  className?: string;
}

export function TabPanel({ id, activeTab, children, className }: TabPanelProps) {
  if (activeTab !== id) return null;
  return (
    <div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      className={className}
    >
      {children}
    </div>
  );
}
