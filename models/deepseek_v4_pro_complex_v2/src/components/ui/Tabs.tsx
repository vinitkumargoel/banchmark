// file: src/components/ui/Tabs.tsx
import { type ReactNode, useCallback } from "react";
import clsx from "clsx";

interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  children: ReactNode;
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  children,
  className,
}: TabsProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      let nextIndex: number | undefined;
      if (e.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (e.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      }
      if (nextIndex !== undefined) {
        const tab = tabs[nextIndex];
        if (tab) {
          e.preventDefault();
          onChange(tab.id);
          const el = document.getElementById(`tab-${tab.id}`);
          el?.focus();
        }
      }
    },
    [tabs, onChange]
  );

  return (
    <div className={clsx("w-full", className)}>
      <div
        role="tablist"
        className="flex border-b border-border-subtle"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={clsx(
              "relative px-3 py-2 text-[13px] font-medium transition-colors",
              activeTab === tab.id
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary",
              "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-t",
              activeTab === tab.id
                ? "after:bg-accent"
                : "after:bg-transparent"
            )}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            tabIndex={activeTab === tab.id ? 0 : -1}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-3">
        {children}
      </div>
    </div>
  );
}
