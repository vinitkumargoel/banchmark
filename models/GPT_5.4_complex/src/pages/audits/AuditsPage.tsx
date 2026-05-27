import { Link } from "react-router-dom";
import { DataTable, type DataColumn } from "@/components/composites/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { DevRouteCrash } from "@/pages/shared/DevRouteCrash";
import { PageHeader } from "@/pages/shared/PageHeader";
import { useEntitiesStore } from "@/stores/entities-store";
import { useState } from "react";

export default function AuditsPage() {
  const audits = Object.values(useEntitiesStore((state) => state.audits));
  const [state, setState] = useState("all");
  const filtered = state === "all" ? audits : audits.filter((item) => item.state === state);
  const columns: DataColumn<(typeof audits)[number]>[] = [
    { key: "name", label: "Name", render: (item) => item.name },
    { key: "framework", label: "Framework", render: (item) => item.framework },
    { key: "state", label: "State", render: (item) => <Badge value={item.state} /> },
    { key: "lead", label: "Lead auditor", render: (item) => item.leadAuditor },
    { key: "owner", label: "Owner", render: (item) => item.ownerId },
    { key: "scope", label: "Scope window", render: (item) => `${item.scopeStart.slice(0, 10)} → ${item.scopeEnd.slice(0, 10)}` },
    { key: "findings", label: "Open findings", render: (item) => item.findings.filter((finding) => finding.status === "open").length },
    { key: "next", label: "Next milestone", render: (item) => item.nextMilestone.slice(0, 10) },
  ];
  return (
    <div className="page-shell grid gap-4">
      <DevRouteCrash />
      <PageHeader title="Audits" />
      <Tabs value={state} onChange={setState} items={[{ label: "All", value: "all" }, { label: "Fieldwork", value: "fieldwork" }, { label: "Scoping", value: "scoping" }, { label: "Remediation", value: "remediation" }, { label: "Issued", value: "issued" }, { label: "Closed", value: "closed" }]} />
      <DataTable items={filtered} columns={columns} rowKey={(item) => item.id} onRowClick={(item) => void item} />
      <div className="grid gap-3 xl:grid-cols-3">
        {filtered.map((audit) => <Link key={audit.id} to={`/app/audits/${audit.id}`}><Card>{audit.name}</Card></Link>)}
      </div>
    </div>
  );
}
