import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEntitiesStore } from '@/stores/entities';
import { TabsBar } from '@/components/ui/Tabs';
import { Kanban } from '@/components/composites/Kanban';
import type { AuditRequest } from '@/types/domain';

const timelineState = ['Scoping', 'Fieldwork', 'Remediation', 'Issued', 'Closed'];

export function AuditDetailPage() {
  const { id } = useParams();
  const audit = useEntitiesStore((state) => (id ? state.audits[id] : undefined));
  const moveEvidence = useEntitiesStore((state) => state.updateAuditEvidenceStatus);
  const [tab, setTab] = useState('Overview');

  if (!audit) {
    return <div className="text-sm">Audit not found</div>;
  }

  const requestColumns: { id: AuditRequest['type']; title: string; items: AuditRequest[] }[] = [
    {
      id: 'Requested',
      title: 'Requested',
      items: audit.evidenceRequests.filter((request) => request.type === 'Requested'),
    },
    {
      id: 'Provided',
      title: 'Provided',
      items: audit.evidenceRequests.filter((request) => request.type === 'Provided'),
    },
    {
      id: 'Accepted',
      title: 'Accepted',
      items: audit.evidenceRequests.filter((request) => request.type === 'Accepted'),
    },
    {
      id: 'Rejected',
      title: 'Rejected',
      items: audit.evidenceRequests.filter((request) => request.type === 'Rejected'),
    },
  ];

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">{audit.name}</h1>
      <div className="flex gap-2">
        {timelineState.map((entry) => (
          <div key={entry} className="rounded border border-[var(--border)] px-2 py-1 text-xs">
            {entry}
          </div>
        ))}
      </div>
      <TabsBar tabs={['Overview', 'Findings', 'Evidence requests', 'Timeline', 'Files']} value={tab} onChange={setTab}>
        {tab === 'Overview' ? <div className="text-sm">Lead auditor: {audit.leadAuditor}</div> : null}
        {tab === 'Findings' ? (
          <ul className="space-y-1 text-sm">
            {audit.findings.map((finding) => (
              <li key={finding.id} className="rounded border border-[var(--border)] p-2">
                {finding.controlId} · {finding.severity} · {finding.response}
              </li>
            ))}
          </ul>
        ) : null}
        {tab === 'Evidence requests' ? (
          <Kanban
            columns={requestColumns}
            onReorder={(itemId, _, destinationId) => {
              moveEvidence(audit.id, itemId, destinationId as AuditRequest['type'], 'person-01');
            }}
            renderCard={(item) => <div className="text-sm">{item.controlId}</div>}
          />
        ) : null}
        {tab === 'Timeline' ? (
          <div className="space-y-1 text-sm">
            {audit.activity.slice(0, 25).map((event) => (
              <div key={event.id}>{event.message}</div>
            ))}
          </div>
        ) : null}
        {tab === 'Files' ? <div className="text-sm">No files available in this demo.</div> : null}
      </TabsBar>
    </div>
  );
}
