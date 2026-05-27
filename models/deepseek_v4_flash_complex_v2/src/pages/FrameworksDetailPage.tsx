/* file: src/pages/FrameworksDetailPage.tsx */

import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';

import { Button } from '../components/ui/Button.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';

const statusBadge: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  not_started: 'default', in_progress: 'info', implemented: 'success', needs_review: 'warning', failing: 'danger',
};

export default function FrameworksDetailPage() {
  const { key } = useParams<{ key: string }>();
  const frameworks = useEntitiesStore((s) => s.frameworks);
  const controls = useEntitiesStore((s) => s.controls);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const framework = frameworks.find((f) => f.key === key);
  const frameworkControls = key ? controls.filter((c) => c.frameworkKey === key) : [];

  const byCategory = useMemo(() => {
    const grouped: Record<string, typeof controls> = {};
    for (const c of frameworkControls) {
      const catId = c.categoryId;
      if (!grouped[catId]) grouped[catId] = [];
      grouped[catId]!.push(c);
    }
    return grouped;
  }, [frameworkControls]);

  if (!framework) {
    return <div className="p-6 text-[var(--text-tertiary)]">Framework not found.</div>;
  }

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const stats = [
    { label: 'Total', value: framework.totalControls, color: '' },
    { label: 'Implemented', value: framework.implemented, color: 'success' },
    { label: 'In Progress', value: framework.inProgress, color: 'info' },
    { label: 'Needs Review', value: framework.needsReview, color: 'warning' },
    { label: 'Failing', value: framework.failing, color: 'danger' },
    { label: 'Not Started', value: framework.notStarted, color: 'default' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">{framework.name}</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-1">{framework.description}</p>
        </div>
        <Button variant="secondary">Export status report</Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        {stats.map((s) => (
          <Card key={s.label} className="min-w-[100px]">
            <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium">{s.label}</div>
            <div className={`text-[20px] font-semibold tabular-nums mt-1 ${s.color ? `text-[var(--${s.color}-fg)]` : 'text-[var(--text-primary)]'}`}>
              {s.value}
            </div>
          </Card>
        ))}
      </div>

      <div className="space-y-2">
        {framework.categories.map((cat) => {
          const catControls = byCategory[cat.id] || [];
          const isExpanded = expandedSections.has(cat.id) || catControls.length < 5;
          return (
            <Card key={cat.id} padding={false}>
              <button
                onClick={() => toggleSection(cat.id)}
                className="flex items-center gap-2 w-full px-4 py-2.5 text-left hover:bg-[var(--bg-surface-2)]"
              >
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <span className="flex-1 text-[13px] font-semibold text-[var(--text-primary)]">{cat.name}</span>
                <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">{catControls.length} controls</span>
              </button>
              {isExpanded && (
                <div className="border-t border-[var(--border-subtle)]">
                  {catControls.map((c) => (
                    <div key={c.id} className="flex items-center gap-3 px-4 py-2 hover:bg-[var(--bg-surface-2)] cursor-pointer border-b border-[var(--border-subtle)] last:border-b-0">
                      <span className="font-mono text-[12px] text-[var(--text-secondary)] tabular-nums w-[100px]">{c.id}</span>
                      <span className="flex-1 text-[13px] text-[var(--text-primary)] truncate">{c.name}</span>
                      <Badge variant={statusBadge[c.status] || 'default'} size="sm">{c.status.replace(/_/g, ' ')}</Badge>
                      <Avatar name={c.ownerId} size="sm" />
                      <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">{c.evidenceCount} ev</span>
                      <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">
                        {c.lastReviewed ? new Date(c.lastReviewed).toLocaleDateString() : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}