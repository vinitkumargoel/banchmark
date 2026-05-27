// file: src/pages/settings/panels.tsx
import { useState, type ReactNode } from "react";
import { Copy, Eye, EyeOff, Plus } from "lucide-react";
import { Input, Select, Switch, Avatar, Badge } from "@/components/ui";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { useToast } from "@/stores/toastStore";
import { FRAMEWORK_KEYS, FRAMEWORK_LABEL } from "@/lib/frameworkMeta";

export interface SettingsForm {
  orgName: string; orgDomain: string; timezone: string;
  ssoEnabled: boolean; ssoProvider: string; ssoDomain: string; ssoEnforce: boolean;
  fwSoc2: boolean; fwIso: boolean; fwHipaa: boolean; fwGdpr: boolean; fwPci: boolean;
  intSlack: boolean; intJira: boolean; intAws: boolean; intOkta: boolean; intGithub: boolean;
  ntfDigest: boolean; ntfMention: boolean; ntfDue: boolean; ntfWeekly: boolean;
}

export const DEFAULT_SETTINGS: SettingsForm = {
  orgName: "Helix Demo, Inc.", orgDomain: "helix.demo", timezone: "America/New_York",
  ssoEnabled: true, ssoProvider: "okta", ssoDomain: "helix.demo", ssoEnforce: false,
  fwSoc2: true, fwIso: true, fwHipaa: true, fwGdpr: true, fwPci: false,
  intSlack: true, intJira: true, intAws: true, intOkta: true, intGithub: false,
  ntfDigest: true, ntfMention: true, ntfDue: true, ntfWeekly: false,
};

const FW_KEYS: Array<[keyof SettingsForm, string]> = [["fwSoc2", "soc2"], ["fwIso", "iso27001"], ["fwHipaa", "hipaa"], ["fwGdpr", "gdpr"], ["fwPci", "pci_dss"]];

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-subtle py-3 last:border-0">
      <div><p className="text-[13px] font-medium text-primary">{label}</p>{hint && <p className="text-[12px] text-tertiary">{hint}</p>}</div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function ApiKeys() {
  const toast = useToast();
  const [keys, setKeys] = useState([
    { id: "k1", name: "Production", value: "hgrc_live_8Kd2f9Lp02nXqYwR7sV1tZ" },
    { id: "k2", name: "CI pipeline", value: "hgrc_ci_3Bn7m1Qp84rTgHx0aW2eUc" },
  ]);
  const [shown, setShown] = useState<Set<string>>(new Set());
  const mask = (v: string) => `${v.slice(0, 8)}${"•".repeat(16)}`;
  return (
    <div>
      {keys.map((k) => (
        <Row key={k.id} label={k.name}>
          <div className="flex items-center gap-2">
            <code className="rounded bg-surface-2 px-2 py-1 font-mono text-[12px] text-secondary">{shown.has(k.id) ? k.value : mask(k.value)}</code>
            <button type="button" aria-label="Reveal key" onClick={() => setShown((s) => { const n = new Set(s); n.has(k.id) ? n.delete(k.id) : n.add(k.id); return n; })} className="grid size-7 place-items-center rounded text-tertiary hover:text-primary">{shown.has(k.id) ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
            <button type="button" aria-label="Copy key" onClick={() => { void navigator.clipboard?.writeText(k.value); toast.success("Copied", "API key copied to clipboard."); }} className="grid size-7 place-items-center rounded text-tertiary hover:text-primary"><Copy className="size-4" /></button>
          </div>
        </Row>
      ))}
      <button type="button" onClick={() => { setKeys((ks) => [...ks, { id: `k${ks.length + 1}`, name: "New key", value: `hgrc_live_${Math.random().toString(36).slice(2, 18)}` }]); toast.success("API key created"); }} className="mt-3 inline-flex items-center gap-1.5 rounded-control border border-default bg-surface px-2.5 py-1.5 text-[13px] font-medium text-primary hover:bg-surface-2"><Plus className="size-3.5" /> Create API key</button>
    </div>
  );
}

export function SettingsPanel({ panel, form, set }: { panel: string; form: SettingsForm; set: (p: Partial<SettingsForm>) => void }) {
  const people = useEntitiesStore((s) => s.people);
  const tg = (key: keyof SettingsForm) => (v: boolean) => set({ [key]: v } as Partial<SettingsForm>);

  if (panel === "organization") return (
    <div className="space-y-3">
      <Row label="Organization name"><Input className="w-64" value={form.orgName} onChange={(e) => set({ orgName: e.target.value })} /></Row>
      <Row label="Primary domain"><Input className="w-64" value={form.orgDomain} onChange={(e) => set({ orgDomain: e.target.value })} /></Row>
      <Row label="Reporting timezone"><Select className="w-64" value={form.timezone} onChange={(e) => set({ timezone: e.target.value })} options={[{ value: "America/New_York", label: "America/New_York" }, { value: "America/Los_Angeles", label: "America/Los_Angeles" }, { value: "Europe/London", label: "Europe/London" }, { value: "UTC", label: "UTC" }]} /></Row>
    </div>
  );
  if (panel === "members") return (
    <div>{people.map((p) => (
      <Row key={p.id} label={p.name} hint={`${p.title} · ${p.email}`}><Badge>{p.role}</Badge></Row>
    ))}</div>
  );
  if (panel === "roles") return (
    <div className="space-y-3">
      <Row label="Admins manage workspace settings" hint="Full access to all configuration"><Switch checked aria-label="Admins manage" onChange={() => undefined} /></Row>
      <Row label="Editors can modify controls & evidence" hint="Create and edit program records"><Switch checked aria-label="Editors edit" onChange={() => undefined} /></Row>
      <Row label="Auditors have read-only access" hint="External assessor scope"><Switch checked aria-label="Auditors read" onChange={() => undefined} /></Row>
    </div>
  );
  if (panel === "frameworks") return (
    <div>{FW_KEYS.map(([k, fk]) => (
      <Row key={k} label={FRAMEWORK_LABEL[fk as (typeof FRAMEWORK_KEYS)[number]].name}><Switch aria-label={`Toggle ${fk}`} checked={form[k] as boolean} onChange={tg(k)} /></Row>
    ))}</div>
  );
  if (panel === "integrations") return (
    <div>
      {([["intSlack", "Slack"], ["intJira", "Jira"], ["intAws", "AWS Config"], ["intOkta", "Okta"], ["intGithub", "GitHub"]] as Array<[keyof SettingsForm, string]>).map(([k, name]) => (
        <Row key={k} label={name} hint={form[k as keyof SettingsForm] ? "Connected" : "Not connected"}><Switch aria-label={`Toggle ${name}`} checked={form[k] as boolean} onChange={tg(k)} /></Row>
      ))}
    </div>
  );
  if (panel === "notifications") return (
    <div>
      {([["ntfDigest", "Daily digest email"], ["ntfMention", "Mention alerts"], ["ntfDue", "Due-date reminders"], ["ntfWeekly", "Weekly program report"]] as Array<[keyof SettingsForm, string]>).map(([k, name]) => (
        <Row key={k} label={name}><Switch aria-label={`Toggle ${name}`} checked={form[k] as boolean} onChange={tg(k)} /></Row>
      ))}
    </div>
  );
  if (panel === "api-keys") return <ApiKeys />;
  if (panel === "sso") return (
    <div className="space-y-3">
      <Row label="Single sign-on" hint="Allow members to sign in via SSO"><Switch aria-label="SSO" checked={form.ssoEnabled} onChange={tg("ssoEnabled")} /></Row>
      <Row label="Provider"><Select className="w-48" value={form.ssoProvider} onChange={(e) => set({ ssoProvider: e.target.value })} options={[{ value: "okta", label: "Okta" }, { value: "azure", label: "Azure AD" }, { value: "google", label: "Google Workspace" }]} /></Row>
      <Row label="SSO domain"><Input className="w-64" value={form.ssoDomain} onChange={(e) => set({ ssoDomain: e.target.value })} /></Row>
      <Row label="Enforce SSO for all members" hint="Disable password sign-in"><Switch aria-label="Enforce SSO" checked={form.ssoEnforce} onChange={tg("ssoEnforce")} /></Row>
    </div>
  );
  return (
    <div className="space-y-3">
      <Row label="Plan" hint="11,420 / 15,000 evidence items used"><Badge tone="info">Scale</Badge></Row>
      <Row label="Seats" hint="15 of 25 used"><span className="tnum text-[13px] text-secondary">15 / 25</span></Row>
      <Row label="Billing contact"><span className="inline-flex items-center gap-1.5 text-[13px] text-secondary"><Avatar name="Grace Liu" size="xs" decorative /> Grace Liu</span></Row>
    </div>
  );
}
