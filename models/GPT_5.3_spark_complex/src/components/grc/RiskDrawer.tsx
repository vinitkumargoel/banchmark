import { useLocation, useNavigate } from 'react-router-dom';
import { Drawer } from '@/components/ui/Drawer';
import { useUiStore } from '@/stores/ui';
import { useEntitiesStore } from '@/stores/entities';
import { TabsBar } from '@/components/ui/Tabs';
import { useState } from 'react';

export function RiskDrawer() {
  const openDrawer = useUiStore((state) => state.openDrawer);
  const setOpenDrawer = useUiStore((state) => state.setOpenDrawer);
  const risks = useEntitiesStore((state) => state.risks);
  const id = openDrawer?.startsWith('risk:') ? openDrawer.replace('risk:', '') : '';
  const risk = risks[id];
  const [tab, setTab] = useState('overview');
  const location = useLocation();
  const navigate = useNavigate();

  if (!risk) {
    return null;
  }

  return (
    <Drawer
      open
      onClose={() => {
        setOpenDrawer(null);
      }}
      width={560}
    >
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">{risk.title}</h2>
        <TabsBar tabs={['Overview', 'Treatment', 'Linked controls', 'Activity', 'Comments']} value={tab} onChange={setTab}>
          <div>
            {tab === 'Overview' ? <div className="text-sm">Owner: {risk.ownerId}</div> : null}
            {tab === 'Treatment' ? (
              <div className="space-y-2">
                <label className="text-sm">Type: {risk.treatmentType}</label>
                <div className="text-sm">Residual score: {risk.residualScore}</div>
              </div>
            ) : null}
            {tab === 'Linked controls' ? (
              <ul>
                {risk.linkedControls.map((controlId) => (
                  <li key={controlId} className="text-sm">{controlId}</li>
                ))}
              </ul>
            ) : null}
            {tab === 'Activity' ? <div className="text-sm">{risk.activity.length} events</div> : null}
            {tab === 'Comments' ? <div className="text-sm">No comments</div> : null}
          </div>
        </TabsBar>
      </div>
    </Drawer>
  );
}
