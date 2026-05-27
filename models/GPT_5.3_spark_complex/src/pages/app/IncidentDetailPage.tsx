import { useParams } from 'react-router-dom';
import { useEntitiesStore } from '@/stores/entities';
import { useState } from 'react';
import { TabsBar } from '@/components/ui/Tabs';

export function IncidentDetailPage() {
  const { id } = useParams();
  const incident = useEntitiesStore((state) => (id ? state.incidents[id] : undefined));
  const [tab, setTab] = useState('Overview');

  if (!incident) {
    return <div className="text-sm">Incident not found</div>;
  }

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">{incident.id}</h1>
      <TabsBar tabs={['Overview', 'Timeline', 'Affected', 'Post-mortem', 'Activity']} value={tab} onChange={setTab}>
        {tab === 'Overview' ? (
          <div className="text-sm">
            <p>{incident.title}</p>
            <p>{incident.description}</p>
          </div>
        ) : null}
        {tab === 'Timeline' ? (
          <div className="text-sm">
            <div>Detected: {incident.detectedAt}</div>
            <div>Mitigated: {incident.mitigatedAt ?? 'N/A'}</div>
            <div>Resolved: {incident.resolvedAt ?? 'N/A'}</div>
          </div>
        ) : null}
        {tab === 'Affected' ? <div className="text-sm">No affected systems mapped.</div> : null}
        {tab === 'Post-mortem' ? <div className="text-sm">Post-mortem template placeholder.</div> : null}
        {tab === 'Activity' ? <div className="text-sm">{incident.activity.length} entries</div> : null}
      </TabsBar>
    </div>
  );
}
