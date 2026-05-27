import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FilterBar } from '@/components/composites/FilterBar';
import { SavedViewsTabs } from '@/components/composites/SavedViewsTabs';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { useUiStore } from '@/stores/ui';
import { RiskDrawer } from '@/components/grc/RiskDrawer';
import { RiskStatusBadge } from '@/components/grc/Tokens';

export function RisksPage() {
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks)));
  const setOpenDrawer = useUiStore((state) => state.setOpenDrawer);  const createRiskFromDraft = useEntitiesStore((state) => state.createRiskFromDraft);
  const draft = useEntitiesStore((state) => state.riskDraft);
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState<'table' | 'heatmap'>('table');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '' as string, owner: '', framework: '' });
  const [view, setView] = useState('all');

  const filtered = risks.filter((risk) => {
    if (search && !risk.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filters.status && risk.status !== filters.status) return false;
    if (filters.framework && risk.framework !== filters.framework) return false;
    return true;
  });

  const heat = useMemo(() => {
    const buckets: Record<string, typeof risks> = {};
    for (const risk of filtered) {
      const key = `${risk.likelihood}-${risk.impact}`;
      buckets[key] = [...(buckets[key] ?? []), risk];
    }
    return buckets;
  }, [filtered]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Risks</h1>
        <button
          className="rounded border border-[var(--border)] px-2 py-1"
          onClick={() => navigate('/app/risks/new', { state: { backgroundLocation: location } as never })}
        >
          New risk
        </button>
      </div>
      <FilterBar
        searchValue={search}
        onSearch={setSearch}
        chips={[
          { key: 'status', value: filters.status ? [filters.status] : [], options: [
            { id: 'identified', label: 'Identified' },
            { id: 'assessed', label: 'Assessed' },
            { id: 'mitigating', label: 'Mitigating' },
            { id: 'accepted', label: 'Accepted' },
            { id: 'closed', label: 'Closed' },
          ], onChange: (value) => setFilters((previous) => ({ ...previous, status: value[0] ?? '' })) },
          { key: 'framework', value: filters.framework ? [filters.framework] : [], options: [
            { id: 'soc2', label: 'SOC 2' },
            { id: 'iso27001', label: 'ISO 27001' },
            { id: 'hipaa', label: 'HIPAA' },
            { id: 'gdpr', label: 'GDPR' },
            { id: 'pci_dss', label: 'PCI-DSS' },
          ], onChange: (value) => setFilters((previous) => ({ ...previous, framework: value[0] ?? '' })) },
        ]}
      />
      <SavedViewsTabs
        views={[{ id: 'all', name: 'All', scope: 'risks', filters: {} }]}
        current={view}
        onAdd={() => undefined}
        onChange={(value) => setView(value.id)}
      />

      <div className="mb-2">
        <button onClick={() => setMode(mode === 'table' ? 'heatmap' : 'table')} className="rounded border border-[var(--border)] px-2 py-1">
          Toggle {mode === 'table' ? 'Heat map' : 'Table'}
        </button>
      </div>

      {mode === 'table' ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[var(--text-tertiary)]">
              <th>ID</th>
              <th>Title</th>
              <th>Owner</th>
              <th>Likelihood</th>
              <th>Impact</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((risk) => (
              <tr
                key={risk.id}
                className="cursor-pointer border-b border-[var(--border)]"
                onClick={() => {
                  setOpenDrawer(`risk:${risk.id}`);
                  navigate('/app/risks', { state: { openDrawer: `risk:${risk.id}` } as never });
                }}
              >
                <td className="font-mono">{risk.id}</td>
                <td>{risk.title}</td>
                <td>{risk.ownerId}</td>
                <td>{risk.likelihood}</td>
                <td>{risk.impact}</td>
                <td>{risk.inherentScore}</td>
                <td><RiskStatusBadge status={risk.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="grid grid-cols-5 gap-1 border border-[var(--border)]">
          {Array.from({ length: 25 }, (_, idx) => {
            const impact = (idx % 5) + 1;
            const likelihood = Math.floor(idx / 5) + 1;
            const key = `${likelihood}-${impact}`;
            const list = heat[key] ?? [];
            return (
              <div key={key} className="min-h-24 border border-[var(--border)] p-1">
                <div className="mb-1 text-xs">L {likelihood} x I {impact}</div>
                <div className="text-lg">{list.length}</div>
              </div>
            );
          })}
        </div>
      )}

      <RiskDrawer />
      <RiskNewModal
        open={location.pathname === '/app/risks/new' || location.pathname.includes('/risks/new')}
        draft={draft}
        onSave={(next) => {
          const finalDraft = {
            ...next,
            id: `RISK-${String(risks.length + 1).padStart(3, '0')}`,
          };
          createRiskFromDraft(finalDraft, 'person-01');
          navigate('/app/risks', { replace: true });
        }}
        onClose={() => navigate('/app/risks', { replace: true })}
      />
    </div>
  );
}

function RiskNewModal({
  open,
  draft,
  onSave,
  onClose,
}: {
  open: boolean;
  draft: any;
  onSave: (draft: any) => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState(draft?.title ?? '');
  const [treatmentType, setTreatmentType] = useState(draft?.treatmentType ?? 'Mitigate');
  const [ownerId, setOwnerId] = useState(draft?.ownerId ?? 'person-01');
  const [impact, setImpact] = useState(draft?.impact ?? 2);
  const [likelihood, setLikelihood] = useState(draft?.likelihood ?? 2);

  if (!open) {
    return null;
  }

  const canNext = () => {
    if (step === 1) {
      return title.trim().length > 2;
    }
    if (step === 2) {
      return true;
    }
    return true;
  };

  return (
    <div className="fixed inset-0 z-[90] bg-[var(--bg-overlay)]">
      <div className="mx-auto mt-20 max-w-md rounded bg-[var(--bg-surface)] p-4">
        <h2 className="mb-3 text-lg font-semibold">New risk</h2>
        {step === 1 ? (
          <div className="space-y-2">
            <label className="text-sm">
              Title
              <input className="mt-1 w-full rounded border border-[var(--border)] p-2" value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>
            <label className="text-sm">
              Owner
              <select value={ownerId} onChange={(event) => setOwnerId(event.target.value)} className="mt-1 w-full rounded border border-[var(--border)] p-2">
                <option value="person-01">Elena Mercer</option>
                <option value="person-02">Ravi Kapoor</option>
              </select>
            </label>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="space-y-2">
            <label className="text-sm">
              Likelihood
              <input type="range" min={1} max={5} value={likelihood} onChange={(event) => setLikelihood(Number(event.target.value))} />
            </label>
            <label className="text-sm">
              Impact
              <input type="range" min={1} max={5} value={impact} onChange={(event) => setImpact(Number(event.target.value))} />
            </label>
          </div>
        ) : null}
        {step === 3 ? <RiskTreatmentSection treatmentType={treatmentType} onChange={setTreatmentType} /> : null}
        {step === 4 ? (
          <div className="text-sm">
            <div>{title}</div>
            <div>Owner {ownerId}</div>
            <div>Severity {likelihood * impact}</div>
            <div>Treatment {treatmentType}</div>
          </div>
        ) : null}

        <div className="mt-4 flex justify-between text-sm">
          <button onClick={onClose}>Cancel</button>
          <div className="space-x-2">
            {step > 1 ? <button onClick={() => setStep((value) => value - 1)}>Back</button> : null}
            {step < 4 ? (
              <button disabled={!canNext()} onClick={() => setStep((value) => value + 1)}>
                Next
              </button>
            ) : (
              <button
                onClick={() =>
                  onSave({
                    title,
                    ownerId,
                    likelihood,
                    impact,
                    framework: 'soc2',
                    treatmentType: treatmentType,
                  })
                }
              >
                Create risk
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskTreatmentSection({ treatmentType, onChange }: { treatmentType: string; onChange: (value: string) => void }) {
  const options = ['Mitigate', 'Accept', 'Transfer', 'Avoid'];
  return (
    <label className="text-sm">
      Treatment
      <select value={treatmentType} onChange={(event) => onChange(event.target.value)} className="mt-1 block w-full rounded border border-[var(--border)] p-2">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
