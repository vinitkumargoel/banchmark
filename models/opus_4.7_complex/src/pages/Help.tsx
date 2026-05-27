// file: src/pages/Help.tsx
import { BookOpen, Keyboard, LifeBuoy, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui";
import { useUiStore } from "@/stores/uiStore";

const RESOURCES = [
  { icon: BookOpen, title: "Documentation", body: "Implementation guides for frameworks, evidence collection and audits." },
  { icon: LifeBuoy, title: "Support", body: "Reach the HelixGRC team for help with your compliance program." },
  { icon: MessageSquare, title: "Community", body: "Compare notes with other security and GRC teams." },
];

export default function Help() {
  const openShortcuts = useUiStore((s) => s.setShortcutsOpen);
  return (
    <div>
      <PageHeader title="Help" description="Guides, support and keyboard shortcuts for HelixGRC." />
      <div className="grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {RESOURCES.map((r) => (
          <Card key={r.title} padded className="space-y-2">
            <span className="grid size-8 place-items-center rounded-control bg-surface-2 text-secondary">
              <r.icon className="size-4" aria-hidden />
            </span>
            <p className="text-sm font-semibold text-primary">{r.title}</p>
            <p className="text-[13px] text-secondary">{r.body}</p>
          </Card>
        ))}
        <Card padded className="space-y-2">
          <span className="grid size-8 place-items-center rounded-control bg-surface-2 text-secondary">
            <Keyboard className="size-4" aria-hidden />
          </span>
          <p className="text-sm font-semibold text-primary">Keyboard shortcuts</p>
          <p className="text-[13px] text-secondary">Press ? anywhere, or open the reference below.</p>
          <button type="button" onClick={() => openShortcuts(true)} className="text-[13px] font-medium text-info hover:underline">
            View all shortcuts
          </button>
        </Card>
      </div>
    </div>
  );
}
