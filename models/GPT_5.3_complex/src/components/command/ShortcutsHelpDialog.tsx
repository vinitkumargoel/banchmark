import { Dialog } from "../ui";

const groups = [
  { title: "Palette", rows: [["⌘K / Ctrl+K", "Open command palette"], ["⌘+1..9", "Select quick result"]] },
  { title: "Navigation", rows: [["g o", "Overview"], ["g c", "Controls"], ["g r", "Risks"], ["g v", "Vendors"], ["g t", "Tasks"]] },
  { title: "Actions", rows: [["c", "Context create"], ["/", "Focus search"], ["[", "Toggle sidebar"], ["Esc", "Close top overlay"], ["?", "Open this help"]] }
];

interface ShortcutsHelpDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ShortcutsHelpDialog({ open, onClose }: ShortcutsHelpDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Keyboard shortcuts">
      <div className="space-y-4">
        {groups.map((group) => (
          <section key={group.title}>
            <h3 className="mb-2 text-sm font-semibold">{group.title}</h3>
            <div className="space-y-1">
              {group.rows.map(([keys, label]) => (
                <div key={keys} className="flex justify-between gap-3 text-sm">
                  <span className="tabular text-[var(--text-secondary)]">{keys}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Dialog>
  );
}
