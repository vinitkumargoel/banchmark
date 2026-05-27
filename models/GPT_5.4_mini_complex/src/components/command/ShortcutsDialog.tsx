import { Dialog } from "@/components/ui";
import { useUiStore } from "@/stores/useUiStore";
import { KbdHint } from "@/components/ui";

const groups = [
  { title: "Navigation", items: ["g o Overview", "g c Controls", "g r Risks", "g v Vendors", "g t Tasks", "g a Audits", "g i Incidents", "g p Policies", "g s Settings"] },
  { title: "Actions", items: ["c Create contextual item", "/ Focus page search", "[ Toggle sidebar", "Esc Close top-most overlay", "⌘K Open command palette"] },
  { title: "Help", items: ["? Open this dialog", "⌘+1..9 Select palette result"] },
];

export function ShortcutsDialog(): JSX.Element {
  const open = useUiStore((state) => state.helpOpen);
  const setOpen = useUiStore((state) => state.setHelpOpen);
  return <Dialog open={open} onOpenChange={setOpen} title="Keyboard shortcuts"><div className="space-y-4 p-4">{groups.map((group) => <div key={group.title}><div className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-secondary)]">{group.title}</div><div className="space-y-2">{group.items.map((item) => <div key={item} className="flex items-center justify-between rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2 text-sm"><span>{item}</span><KbdHint>{item.split(" ")[0]}</KbdHint></div>)}</div></div>)}</div></Dialog>;
}
