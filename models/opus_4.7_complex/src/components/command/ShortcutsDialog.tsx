// file: src/components/command/ShortcutsDialog.tsx
import { Dialog, KbdHint } from "@/components/ui";
import { useUiStore } from "@/stores/uiStore";

interface Shortcut {
  keys: string[];
  label: string;
  sequence?: boolean;
}
const GROUPS: Array<{ title: string; items: Shortcut[] }> = [
  {
    title: "Navigation",
    items: [
      { keys: ["g", "o"], label: "Go to Overview", sequence: true },
      { keys: ["g", "c"], label: "Go to Controls", sequence: true },
      { keys: ["g", "r"], label: "Go to Risks", sequence: true },
      { keys: ["g", "v"], label: "Go to Vendors", sequence: true },
      { keys: ["g", "t"], label: "Go to Tasks", sequence: true },
      { keys: ["g", "a"], label: "Go to Audits", sequence: true },
      { keys: ["g", "i"], label: "Go to Incidents", sequence: true },
      { keys: ["g", "p"], label: "Go to Policies", sequence: true },
      { keys: ["g", "s"], label: "Go to Settings", sequence: true },
    ],
  },
  {
    title: "Actions",
    items: [
      { keys: ["⌘", "K"], label: "Open command palette" },
      { keys: ["c"], label: "Create (context-aware)" },
      { keys: ["/"], label: "Focus page search" },
      { keys: ["["], label: "Toggle sidebar" },
      { keys: ["?"], label: "Show this help" },
    ],
  },
  {
    title: "Overlays",
    items: [{ keys: ["Esc"], label: "Close drawer, modal or palette" }],
  },
];

export function ShortcutsDialog() {
  const open = useUiStore((s) => s.shortcutsOpen);
  const setOpen = useUiStore((s) => s.setShortcutsOpen);
  return (
    <Dialog open={open} onClose={() => setOpen(false)} title="Keyboard shortcuts" size="lg">
      <div className="grid gap-5 sm:grid-cols-3">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p className="overline mb-2 text-tertiary">{g.title}</p>
            <ul className="space-y-2">
              {g.items.map((s) => (
                <li key={s.label} className="flex items-center justify-between gap-3 text-[13px]">
                  <span className="text-secondary">{s.label}</span>
                  <KbdHint keys={s.keys} sequence={s.sequence ?? false} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Dialog>
  );
}
