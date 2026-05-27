import { useState } from "react";
import { Copy, Eye } from "lucide-react";
import { Button, Card, Input, Switch } from "../../components/ui";

const panels = ["Organization", "Members", "Roles & permissions", "Frameworks enabled", "Integrations", "Notifications", "API keys", "SSO", "Billing"];

export default function SettingsPage() {
  const [panel, setPanel] = useState(panels[0] ?? "Organization");
  const [dirty, setDirty] = useState(false);
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="page">
      <h1 className="page-title">Settings</h1>
      <div className="grid gap-3 lg:grid-cols-[260px_1fr]">
        <Card className="grid content-start gap-1">{panels.map((item) => <button key={item} type="button" onClick={() => setPanel(item)} className={`rounded p-2 text-left text-sm ${item === panel ? "bg-[var(--bg-surface-2)]" : ""}`}>{item}</button>)}</Card>
        <Card className="relative grid gap-4">
          <h2 className="section-title">{panel}</h2>
          {panel === "API keys" ? <div className="grid gap-2"><div className="flex items-center gap-2 rounded border border-[var(--border-subtle)] p-2"><code>{revealed ? "hg_live_8d9af9c02d1b" : "hg_live_••••••••••••"}</code><Button size="sm" icon={<Eye size={14} />} onClick={() => setRevealed(!revealed)}>Reveal</Button><Button size="sm" icon={<Copy size={14} />} onClick={() => navigator.clipboard.writeText("hg_live_8d9af9c02d1b")}>Copy</Button></div></div> : <PanelForm onDirty={() => setDirty(true)} />}
          {dirty ? <div className="sticky bottom-0 flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><span className="text-sm text-[var(--text-secondary)]">Unsaved changes</span><Button variant="primary" onClick={() => setDirty(false)}>Save changes</Button></div> : null}
        </Card>
      </div>
    </div>
  );
}

function PanelForm({ onDirty }: { onDirty: () => void }) {
  return <div className="grid gap-3"><label className="grid gap-1 text-sm">Display name<Input defaultValue="Helix Demo, Inc." onChange={onDirty} /></label><label className="grid gap-1 text-sm">Owner email<Input defaultValue="security@helixdemo.com" onChange={onDirty} /></label><div className="flex items-center justify-between rounded border border-[var(--border-subtle)] p-3"><span>Notify owners before evidence expires</span><Switch label="Notify owners" checked onChange={() => onDirty()} /></div><div className="flex items-center justify-between rounded border border-[var(--border-subtle)] p-3"><span>Require SSO for auditor access</span><Switch label="Require SSO" checked={false} onChange={() => onDirty()} /></div></div>;
}
