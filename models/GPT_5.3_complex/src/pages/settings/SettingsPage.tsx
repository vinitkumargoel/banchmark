import { useMemo, useState } from "react";
import { Button, Card, Input, Switch } from "../../components/ui";

const panels = [
  "Organization",
  "Members",
  "Roles & permissions",
  "Frameworks enabled",
  "Integrations",
  "Notifications",
  "API keys",
  "SSO",
  "Billing"
];

export function SettingsPage() {
  const [active, setActive] = useState(panels[0]);
  const [form, setForm] = useState<Record<string, string | boolean>>({
    orgName: "Helix Demo, Inc.",
    domain: "helixdemo.com",
    emailAlerts: true
  });
  const [saved, setSaved] = useState(form);
  const [reveal, setReveal] = useState(false);
  const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify(saved), [form, saved]);
  return (
    <div className="grid gap-3 lg:grid-cols-[260px_1fr]">
      <Card className="h-fit">
        {panels.map((panel) => (
          <button key={panel} type="button" onClick={() => setActive(panel)} className={`block w-full rounded-[6px] px-2 py-1.5 text-left text-sm ${active === panel ? "bg-[var(--bg-surface-2)]" : ""}`}>
            {panel}
          </button>
        ))}
      </Card>
      <Card className="space-y-3">
        <h1 className="text-xl font-semibold">{active}</h1>
        {active === "Organization" ? (
          <div className="space-y-3">
            <label className="block text-sm">
              Organization name
              <Input value={String(form.orgName)} onChange={(event) => setForm((prev) => ({ ...prev, orgName: event.target.value }))} />
            </label>
            <label className="block text-sm">
              Domain
              <Input value={String(form.domain)} onChange={(event) => setForm((prev) => ({ ...prev, domain: event.target.value }))} />
            </label>
          </div>
        ) : null}
        {active === "Notifications" ? (
          <Switch checked={Boolean(form.emailAlerts)} onChange={(value) => setForm((prev) => ({ ...prev, emailAlerts: value }))} label="Email alerts for expiring evidence" />
        ) : null}
        {active === "API keys" ? (
          <div className="space-y-2">
            {["pk_live_23x8abc...91ee", "pk_live_77k1hde...31ba"].map((key) => (
              <div key={key} className="flex items-center gap-2 rounded-[6px] border border-[var(--border-subtle)] p-2">
                <code className="flex-1 text-sm">{reveal ? key : "••••••••••••••••••••••••••••"}</code>
                <Button variant="secondary" onClick={() => setReveal((prev) => !prev)}>
                  {reveal ? "Hide" : "Reveal"}
                </Button>
                <Button
                  variant="secondary"
                  onClick={async () => {
                    await navigator.clipboard.writeText(key);
                  }}
                >
                  Copy
                </Button>
              </div>
            ))}
          </div>
        ) : null}
      </Card>
      {dirty ? (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border)] bg-[var(--bg-surface)] p-3">
          <div className="mx-auto flex max-w-5xl items-center justify-between">
            <span className="text-sm">You have unsaved changes in {active}.</span>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setForm(saved)}>
                Discard
              </Button>
              <Button onClick={() => setSaved(form)}>Save changes</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
