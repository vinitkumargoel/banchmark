import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/pages/shared/PageHeader";

export default function HelpPage() {
  return (
    <div className="page-shell grid gap-4">
      <PageHeader title="Help" description="Reference material for the live demo workspace." />
      <Card className="grid gap-3">
        <div className="title-section">Keyboard shortcuts</div>
        <div className="grid gap-2 text-sm text-[var(--text-secondary)]">
          <div>⌘K / Ctrl+K opens the command palette.</div>
          <div>[ toggles the sidebar.</div>
          <div>? opens the shortcut help dialog.</div>
          <div>/ focuses list search on the active page.</div>
        </div>
      </Card>
    </div>
  );
}
