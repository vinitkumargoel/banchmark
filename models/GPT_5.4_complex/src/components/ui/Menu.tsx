import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { Popover } from "@/components/ui/Popover";

interface MenuItem {
  label: string;
  onSelect: () => void;
}

export function Menu({ items, label = "Open menu" }: { items: MenuItem[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useState(() => ({ current: null as HTMLButtonElement | null }))[0];
  return (
    <>
      <IconButton
        ref={(node) => {
          ref.current = node;
        }}
        label={label}
        onClick={() => setOpen((value) => !value)}
      >
        <MoreHorizontal className="size-4" />
      </IconButton>
      <Popover anchorRef={ref} open={open} onClose={() => setOpen(false)} width={180}>
        <div role="menu" className="grid gap-1">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              className="focus-ring rounded-[var(--radius-control)] px-3 py-2 text-left text-sm hover:bg-[var(--bg-surface-2)]"
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Popover>
    </>
  );
}
