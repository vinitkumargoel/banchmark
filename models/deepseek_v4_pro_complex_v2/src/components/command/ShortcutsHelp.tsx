// file: src/components/command/ShortcutsHelp.tsx
import { KbdHint } from "../ui/KbdHint";

const shortcuts = [
  { keys: ["⌘", "K"], desc: "Open command palette" },
  { keys: ["?"], desc: "Open this help dialog" },
  { keys: ["g", "then key"], desc: "Navigate: o=Overview c=Controls r=Risks v=Vendors t=Tasks a=Audits i=Incidents p=Policies s=Settings" },
  { keys: ["c"], desc: "Context-aware create" },
  { keys: ["/"], desc: "Focus page search" },
  { keys: ["["], desc: "Toggle sidebar" },
  { keys: ["Esc"], desc: "Close top overlay" },
  { keys: ["t", "t"], desc: "Toggle theme (double-tap)" },
  { keys: ["↑", "↓", "Enter", "Esc"], desc: "Navigate command palette" },
];

interface Props {
  onClose: () => void;
}

export function ShortcutsHelp({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-bg-surface rounded-[var(--radius-dialog)] border border-border shadow-overlay overflow-hidden" role="dialog" aria-label="Keyboard shortcuts">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle">
          <h2 className="text-[14px] font-semibold text-text-primary">Keyboard Shortcuts</h2>
          <KbdHint keys={["Esc"]} />
        </div>
        <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
          {shortcuts.map((s, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <span className="text-[13px] text-text-secondary flex-1">{s.desc}</span>
              <div className="flex items-center gap-1">
                {s.keys.map((k, j) => (
                  <span key={j} className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-mono bg-bg-surface-2 border border-border-subtle text-text-primary">{k}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
