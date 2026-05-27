// file: src/pages/VendorDetail.tsx
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Send } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Tabs, Badge, Progress, Avatar, Button } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { ActivityTimeline } from "@/components/grc/ActivityTimeline";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useTrackRecent } from "@/hooks/useTrackRecent";
import { useToast } from "@/stores/toastStore";
import { vendorTierMeta } from "@/lib/governance";
import { riskStatusMeta as riskMeta } from "@/lib/status";
import { currency, formatDate } from "@/lib/format";
import type { BadgeTone } from "@/components/ui";
import NotFound from "./NotFound";

const TABS = [{ value: "profile", label: "Profile" }, { value: "questionnaire", label: "Questionnaire" }, { value: "contracts", label: "Contracts" }, { value: "risks", label: "Risks" }, { value: "activity", label: "Activity" }];
const SEV_TONE: Record<string, BadgeTone> = { ok: "success", low: "info", medium: "warning", high: "danger" };

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><p className="overline text-tertiary">{label}</p><p className="mt-0.5 text-[13px] text-secondary">{children}</p></div>;
}

export default function VendorDetail() {
  const { id } = useParams<{ id: string }>();
  const vendor = useEntitiesStore((s) => s.vendors.find((v) => v.id === id));
  const risks = useEntitiesStore((s) => s.risks);
  const peopleMap = usePeopleMap();
  const toast = useToast();
  const [tab, setTab] = useState("profile");
  const [openCat, setOpenCat] = useState<string | null>(null);
  const linkedRisks = useMemo(() => (vendor ? risks.filter((r) => vendor.linkedRiskIds.includes(r.id)) : []), [vendor, risks]);
  useTrackRecent(vendor ? { type: "vendor", id: vendor.id, label: vendor.code, title: vendor.name } : null);

  if (!vendor) return <NotFound />;
  const owner = peopleMap.get(vendor.ownerId);

  return (
    <div>
      <PageHeader title={vendor.name}
        description={vendor.category}
        actions={<><Badge tone={vendorTierMeta(vendor.tier).badge}>{vendorTierMeta(vendor.tier).label}</Badge><Button variant="primary" leftIcon={<Send className="size-3.5" />} onClick={() => toast.success("Questionnaire sent", `A security questionnaire was sent to ${vendor.name}.`)}>Send questionnaire</Button></>}>
        <div className="pb-3"><Tabs items={TABS} value={tab} onChange={setTab} /></div>
      </PageHeader>

      <div className="p-4 sm:p-6">
        {tab === "profile" && (
          <div className="grid max-w-2xl grid-cols-2 gap-5 rounded-card border border-subtle bg-surface p-5">
            <Field label="Owner"><span className="inline-flex items-center gap-1.5"><Avatar name={owner?.name ?? "?"} size="xs" decorative /> {owner?.name}</span></Field>
            <Field label="Status">{vendor.status.replace("_", " ")}</Field>
            <Field label="Contact">{vendor.contactName} · {vendor.contactEmail}</Field>
            <Field label="Monthly spend">{currency(vendor.monthlySpend)}</Field>
            <Field label="Services provided">{vendor.servicesProvided}</Field>
            <Field label="Data processed">{vendor.dataProcessed}</Field>
            <Field label="Data residency">{vendor.dataResidency}</Field>
            <Field label="Questionnaire">{vendor.questionnaireCompletion}% complete</Field>
          </div>
        )}
        {tab === "questionnaire" && (
          <div className="max-w-2xl space-y-2">
            {vendor.questionnaire.map((c) => {
              const open = openCat === c.id;
              return (
                <div key={c.id} className="overflow-hidden rounded-card border border-subtle">
                  <button type="button" onClick={() => setOpenCat(open ? null : c.id)} className="flex w-full items-center gap-3 bg-surface px-3 py-2.5 hover:bg-surface-2">
                    <ChevronRight className={`size-4 shrink-0 text-tertiary transition-transform ${open ? "rotate-90" : ""}`} aria-hidden />
                    <span className="flex-1 text-left text-[13px] font-medium text-primary">{c.name}</span>
                    <span className="w-24"><Progress value={c.completion} tone={c.completion >= 80 ? "success" : "info"} aria-label={`${c.name} completion`} /></span>
                    <span className="tnum w-9 text-right text-[12px] text-tertiary">{c.completion}%</span>
                  </button>
                  {open && (
                    <div className="divide-y divide-subtle border-t border-subtle">
                      {c.responses.map((r) => (
                        <div key={r.id} className="px-3 py-2">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-[13px] text-primary">{r.question}</p>
                            <Badge tone={SEV_TONE[r.severity] ?? "neutral"}>{r.severity}</Badge>
                          </div>
                          <p className="mt-0.5 text-[12px] text-secondary">{r.answer}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {tab === "contracts" && (
          <div className="max-w-2xl space-y-2">
            {vendor.contracts.map((ct) => (
              <div key={ct.id} className="flex items-center justify-between gap-3 rounded-card border border-subtle bg-surface p-3">
                <div><p className="text-[13px] font-medium text-primary">{ct.name}</p><p className="tnum text-[12px] text-tertiary">{formatDate(ct.start)} → {formatDate(ct.end)}</p></div>
                <Badge tone={ct.renewalStatus === "expiring" ? "warning" : ct.renewalStatus === "expired" ? "danger" : "neutral"}>{ct.renewalStatus.replace("_", " ")}</Badge>
              </div>
            ))}
          </div>
        )}
        {tab === "risks" && (
          <div className="max-w-2xl space-y-2">
            {linkedRisks.length === 0 && <p className="text-[13px] text-tertiary">No risks linked to this vendor.</p>}
            {linkedRisks.map((r) => (
              <Link key={r.id} to={`/app/risks?drawer=risk:${r.id}`} className="flex items-center gap-3 rounded-card border border-subtle bg-surface p-3 hover:bg-surface-2">
                <span className="font-mono text-[12px] text-tertiary">{r.code}</span>
                <span className="min-w-0 flex-1 truncate text-[13px] text-primary">{r.title}</span>
                <StatusBadge meta={riskMeta(r.status)} />
              </Link>
            ))}
          </div>
        )}
        {tab === "activity" && <div className="max-w-2xl"><ActivityTimeline events={vendor.activity} peopleMap={peopleMap} /></div>}
      </div>
    </div>
  );
}
