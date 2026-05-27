import { useParams } from 'react-router-dom';
import { TabsBar } from '@/components/ui/Tabs';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { useState } from 'react';

export function VendorDetailPage() {
  const { id } = useParams();
  const vendor = useEntitiesStore((state) => (id ? state.vendors[id] : undefined));
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks).filter((risk) => risk.linkedControls.length > 0)));
  const [tab, setTab] = useState('Profile');

  if (!vendor) {
    return <div className="text-sm">Vendor not found</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{vendor.name}</h1>
        <button className="rounded border border-[var(--border)] px-2 py-1">Send questionnaire</button>
      </div>
      <TabsBar
        tabs={['Profile', 'Questionnaire', 'Contracts', 'Risks', 'Activity']}
        value={tab}
        onChange={setTab}
      >
        {tab === 'Profile' ? (
          <div className="text-sm">
            <p>Category: {vendor.category}</p>
            <p>Tier: {vendor.tier}</p>
            <p>Monthly spend: ${vendor.monthlySpend}</p>
            <p>Contract start: {vendor.contractStart}</p>
            <p>Contract end: {vendor.contractEnd}</p>
          </div>
        ) : null}
        {tab === 'Questionnaire' ? (
          <div className="space-y-2">
            {Array.from({ length: 12 }, (_, idx) => (
              <details key={idx} className="border border-[var(--border)] p-2">
                <summary>Category {idx + 1}</summary>
                <div className="mt-2 text-sm">Response completeness: {Math.round((vendor.questionnaireCompletion + idx) % 100)}%</div>
              </details>
            ))}
          </div>
        ) : null}
        {tab === 'Contracts' ? <div className="text-sm">No contract history in this demo.</div> : null}
        {tab === 'Risks' ? (
          <ul className="text-sm space-y-1">
            {risks.map((risk) => (
              <li key={risk.id}> {risk.id}: {risk.title}</li>
            ))}
          </ul>
        ) : null}
      </TabsBar>
    </div>
  );
}
