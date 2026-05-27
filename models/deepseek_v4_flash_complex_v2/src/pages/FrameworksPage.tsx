/* file: src/pages/FrameworksPage.tsx */

import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card.tsx';
import { Progress } from '../components/ui/Progress.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';

export default function FrameworksPage() {
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Frameworks</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {frameworks.map((fw) => {
          const pct = fw.totalControls > 0 ? Math.round((fw.implemented / fw.totalControls) * 100) : 0;
          return (
            <Card
              key={fw.id}
              className="cursor-pointer hover:border-[var(--border-strong)] transition-colors"
              onClick={() => navigate(`/app/frameworks/${fw.key}`)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{fw.name}</h3>
                  <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{fw.version}</p>
                </div>
                <Badge variant="info" size="sm">{fw.totalControls} controls</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1">
                  <Progress value={fw.implemented} max={fw.totalControls} />
                </div>
                <span className="text-[12px] font-medium text-[var(--text-secondary)] tabular-nums">{pct}%</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[var(--text-tertiary)]">
                {fw.lastAssessmentDate && <span>Last assessed: {new Date(fw.lastAssessmentDate).toLocaleDateString()}</span>}
                {fw.nextAuditDate && <span>Next audit: {new Date(fw.nextAuditDate).toLocaleDateString()}</span>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}