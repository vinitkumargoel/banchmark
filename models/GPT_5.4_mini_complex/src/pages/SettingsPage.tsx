import { useState } from "react";
import { Button, Card, Input, Select, Switch, Textarea } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";

const panels = ["Organization", "Members", "Roles & permissions", "Frameworks enabled", "Integrations", "Notifications", "API keys", "SSO", "Billing"];

export function SettingsPage(): JSX.Element {
  const [panel, setPanel] = useState(panels[0]);
  return <PageFrame title="Settings"><div className="grid gap-4 lg:grid-cols-[220px_1fr]"><div className="space-y-1">{panels.map((item) => <button key={item} className="block w-full rounded-[var(--radius-control)] px-3 py-2 text-left text-sm hover:bg-[var(--bg-surface-2)]" onClick={() => setPanel(item)}>{item}</button>)}</div><Card className="space-y-4 p-[var(--card-pad)]"><div className="text-sm font-medium">{panel}</div><div className="grid gap-3 md:grid-cols-2"><Input placeholder="Organization name" /><Select><option>US</option><option>EU</option></Select><Textarea placeholder="Notes" /><div className="flex items-center gap-2"><Switch checked={true} onChange={() => undefined} /><span className="text-sm">Enable SSO</span></div></div><div className="sticky bottom-0 mt-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pt-3"><Button>Save changes</Button></div></Card></div></PageFrame>;
}
