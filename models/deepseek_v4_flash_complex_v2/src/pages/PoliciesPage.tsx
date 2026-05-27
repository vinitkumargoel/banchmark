/* file: src/pages/PoliciesPage.tsx */

import { useState } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { useEntitiesStore } from '../stores/entitiesStore.ts';

const stateColors: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  draft: 'default', in_review: 'warning', approved: 'info', published: 'success', retired: 'default',
};

export default function PoliciesPage() {
  const policies = useEntitiesStore((s) => s.policies);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [v1, setV1] = useState(0);
  const [v2, setV2] = useState(1);

  const selected = policies.find((p) => p.id === selectedId);

  const grouped = policies.reduce<Record<string, typeof policies>>((acc, p) => {
    const cat = p.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat]!.push(p);
    return acc;
  }, {});

  // Simple line-level diff
  const renderDiff = (a: string, b: string) => {
    const linesA = a.split('\n');
    const linesB = b.split('\n');
    const maxLen = Math.max(linesA.length, linesB.length);
    const diff: { text: string; type: 'same' | 'added' | 'removed' }[] = [];
    for (let i = 0; i < maxLen; i++) {
      if (i >= linesA.length) diff.push({ text: linesB[i] || '', type: 'added' });
      else if (i >= linesB.length) diff.push({ text: linesA[i] || '', type: 'removed' });
      else if (linesA[i] !== linesB[i]) {
        diff.push({ text: `- ${linesA[i]}`, type: 'removed' });
        diff.push({ text: `+ ${linesB[i]}`, type: 'added' });
      } else {
        diff.push({ text: linesA[i] || '', type: 'same' });
      }
    }
    return diff;
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Policies</h1>

      {selected && (
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{selected.title}</h3>
            <Badge variant={stateColors[selected.state]} size="sm">{selected.state}</Badge>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <select value={v1} onChange={(e) => setV1(Number(e.target.value))} className="h-7 px-2 text-[12px] bg-[var(--bg-surface)] border border-[var(--border)] radius-input">
              {selected.versions.map((ver, i) => <option key={ver.id} value={i}>{ver.versionNumber}</option>)}
            </select>
            <span className="text-[11px] text-[var(--text-tertiary)]">vs</span>
            <select value={v2} onChange={(e) => setV2(Number(e.target.value))} className="h-7 px-2 text-[12px] bg-[var(--bg-surface)] border border-[var(--border)] radius-input">
              {selected.versions.map((ver, i) => <option key={ver.id} value={i}>{ver.versionNumber}</option>)}
            </select>
          </div>
          <div className="font-mono text-[12px] leading-relaxed bg-[var(--bg-surface-2)] rounded-[6px] p-3 max-h-[300px] overflow-y-auto">
            {v1 !== v2 && selected.versions[v1] && selected.versions[v2]
              ? renderDiff(selected.versions[v1]!.content, selected.versions[v2]!.content).map((line, i) => (
                  <div key={i} className={line.type === 'added' ? 'bg-[var(--success-bg)] text-[var(--success-fg)]' : line.type === 'removed' ? 'bg-[var(--danger-bg)] text-[var(--danger-fg)]' : ''}>
                    {line.text}
                  </div>
                ))
              : <div>{selected.versions[v1]?.content}</div>}
          </div>
          <div className="flex items-center gap-3 mt-3 text-[11px] text-[var(--text-tertiary)]">
            <span>Approvers:</span>
            {selected.approvers.map((ap) => (
              <span key={ap.personId} className="flex items-center gap-1">
                <Avatar name={ap.personId} size="sm" />
                <Badge size="sm" variant={ap.status === 'approved' ? 'success' : ap.status === 'rejected' ? 'danger' : 'default'}>{ap.status}</Badge>
              </span>
            ))}
          </div>
          <button onClick={() => setSelectedId(null)} className="mt-3 text-[11px] text-[var(--accent)] hover:underline">Back to list</button>
        </Card>
      )}

      {!selected && Object.entries(grouped).map(([cat, items]) => (
        <div key={cat}>
          <h3 className="text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium mb-2">{cat}</h3>
          <div className="space-y-1">
            {items.map((p) => (
              <div key={p.id} onClick={() => { setSelectedId(p.id); setV1(0); setV2(Math.min(1, p.versions.length - 1)); }} className="flex items-center gap-3 px-3 py-2 hover:bg-[var(--bg-surface-2)] rounded-[6px] cursor-pointer">
                <span className="flex-1 text-[13px] text-[var(--text-primary)]">{p.title}</span>
                <Badge variant={stateColors[p.state]} size="sm">{p.state}</Badge>
                <span className="text-[11px] text-[var(--text-tertiary)]">{p.versions.length} versions</span>
                <Avatar name={p.ownerId} size="sm" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}