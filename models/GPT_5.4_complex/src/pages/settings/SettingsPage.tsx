import { useState } from "react";
import { Copy, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";

const panels = ["Organization", "Members", "Roles & permissions", "Frameworks enabled", "Integrations", "Notifications", "API keys", "SSO", "Billing"] as const;

export default function SettingsPage() {
  const [active, setActive] = useState<(typeof panels)[number]>("Organization");
  const [dirty, setDirty] = useState(false);
  const [showKeys, setShowKeys] = useState(false);
  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Settings" description="Workspace configuration, authentication, and billing controls." />
      <div className="grid gap-4 xl:grid-cols-[260px_1fr]">
        <Card className="grid gap-2">
          {panels.map((panel) => (
            <button key={panel} type="button" onClick={() => setActive(panel)} className={`rounded-[var(--radius-control)] px-3 py-2 text-left text-sm ${active === panel ? "bg-[var(--bg-surface-2)] text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"}`}>{panel}</button>
          ))}
        </Card>
        <Card className="grid gap-4 pb-24">
          <div className="title-section">{active}</div>
          <label className="grid gap-2"><span className="label">Display name</span><Input defaultValue="Helix Demo, Inc." onChange={() => setDirty(true)} /></label>
          <label className="grid gap-2"><span className="label">Primary contact</span><Input defaultValue="security@helix-demo.com" onChange={() => setDirty(true)} /></label>
          <Switch checked label="Enable weekly summary email" onChange={() => setDirty(true)} />
          <Switch checked={false} label="Require approver for policy publication" onChange={() => setDirty(true)} />
          {active === "API keys" ? (
            <div className="grid gap-3">
              {["Live ingestion key", "Auditor export key"].map((label, index) => (
                <div key={label} className="flex items-center justify-between rounded-[var(--radius-control)] border border-[var(--border-subtle)] px-3 py-2">
                  <div>
                    <div className="text-sm font-medium">{label}</div>
                    <div className="mono text-sm text-[var(--text-secondary)]">{showKeys ? `hx_live_${index}3f2b714abc` : "••••••••••••••••••••"}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button tone="secondary" onClick={() => setShowKeys((value) => !value)}>{showKeys ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</Button>
                    <Button tone="secondary"><Copy className="size-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          <div className="fixed bottom-0 right-0 left-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3 xl:left-[calc(260px+var(--sidebar-width)+24px)]">
            <div className="mx-auto flex max-w-5xl items-center justify-between">
              <div className="text-sm text-[var(--text-secondary)]">{dirty ? "Unsaved changes" : "No pending changes"}</div>
              <Button disabled={!dirty}>Save changes</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
