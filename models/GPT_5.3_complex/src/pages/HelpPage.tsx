import { Card } from "../components/ui";

export function HelpPage() {
  return (
    <Card>
      <h1 className="text-2xl font-semibold">Help</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Use ⌘K for command palette, press ? for shortcuts, and open Reports for print-ready exports.</p>
    </Card>
  );
}
