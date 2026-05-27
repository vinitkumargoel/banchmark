/* file: src/pages/ControlsPage.tsx */

import { useState, useMemo } from 'react';
import { LayoutGrid, Table2, Plus } from 'lucide-react';
import { useEntitiesStore } from '../stores/entitiesStore.ts';
import { useUiStore } from '../stores/uiStore.ts';
import { useUrlState, useUrlArrayState } from '../hooks/useUrlState.ts';
import { DataTable, type Column } from '../components/ui/DataTable.tsx';
import { Kanban } from '../components/ui/Kanban.tsx';
import { FilterBar, type FilterConfig } from '../components/ui/FilterBar.tsx';
import { SavedViewsTabs } from '../components/ui/SavedViewsTabs.tsx';
import { Badge } from '../components/ui/Badge.tsx';
import { Avatar } from '../components/ui/Avatar.tsx';
import { Button } from '../components/ui/Button.tsx';
import { EmptyState } from '../components/ui/EmptyState.tsx';
import type { Control, ControlStatus } from '../types/index.ts';

const statusBadgeVariant: Record<ControlStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  not_started: 'default', in_progress: 'info', implemented: 'success', needs_review: 'warning', failing: 'danger',
};

const defaultViews = [
  { id: 'all', name: 'All', filters: {} },
  { id: 'my', name: 'My controls', filters: { owner: 'P-001' } },
  { id: 'failing', name: 'Failing', filters: { status: 'failing' } },
  { id: 'no-evidence', name: 'No evidence', filters: { evidence: 'missing' } },
];

const statuses: ControlStatus[] = ['not_started', 'in_progress', 'implemented', 'needs_review', 'failing'];

const filtersConfig: FilterConfig[] = [
  { key: 'search', label: 'Search', type: 'search' },
  { key: 'framework', label: 'Framework', type: 'multi-select', options: [
    { value: 'soc2', label: 'SOC 2' }, { value: 'iso27001', label: 'ISO 27001' },
    { value: 'hipaa', label: 'HIPAA' }, { value: 'gdpr', label: 'GDPR' }, { value: 'pci_dss', label: 'PCI DSS' },
  ]},
  { key: 'status', label: 'Status', type: 'multi-select', options: statuses.map((s) => ({ value: s, label: s.replace(/_/g, ' ') })) },
  { key: 'owner', label: 'Owner', type: 'select', options: [] },
  { key: 'evidence', label: 'Evidence', type: 'select', options: [{ value: 'missing', label: 'Missing' }, { value: 'current', label: 'Current' }] },
];

const columns: Column<Control>[] = [
  { key: 'id', label: 'ID', sortable: true, width: '110px', render: (c) => <span className="font-mono text-[12px] text-[var(--text-secondary)] tabular-nums">{c.id}</span> },
  { key: 'name', label: 'Name', sortable: true, render: (c) => <span className="truncate">{c.name}</span> },
  { key: 'frameworks', label: 'Frameworks', width: '140px', render: (c) => (
    <div className="flex gap-1 flex-wrap">
      {c.frameworkRequirements.slice(0, 2).map((r) => (
        <Badge key={r.requirementId} size="sm">{r.frameworkKey.toUpperCase()}</Badge>
      ))}
      {c.frameworkRequirements.length > 2 && <span className="text-[11px] text-[var(--text-tertiary)]">+{c.frameworkRequirements.length - 2}</span>}
    </div>
  )},
  { key: 'status', label: 'Status', sortable: true, width: '120px', render: (c) => (
    <Badge variant={statusBadgeVariant[c.status]} size="sm">{c.status.replace(/_/g, ' ')}</Badge>
  )},
  { key: 'owner', label: 'Owner', sortable: true, width: '100px', render: (c) => (
    <div className="flex items-center gap-1.5">
      <Avatar name={c.ownerId} size="sm" />
      <span className="text-[12px] truncate">{c.ownerId}</span>
    </div>
  )},
  { key: 'evidence', label: 'Evidence', sortable: true, width: '80px', render: (c) => (
    <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">{c.evidenceCount}</span>
  )},
  { key: 'nextReview', label: 'Next review', sortable: true, width: '120px', render: (c) => (
    <span className="text-[12px] text-[var(--text-tertiary)] tabular-nums">{c.nextReview ? new Date(c.nextReview).toLocaleDateString() : '—'}</span>
  )},
];

export default function ControlsPage() {
  const controls = useEntitiesStore((s) => s.controls);
  const addToast = useUiStore((s) => s.addToast);
  const [view, setView] = useUrlState('view', 'table');
  const [activeView, setActiveView] = useUrlState('savedView', 'all');
  const [search, setSearch] = useUrlState('q');
  const [frameworkFilter, setFrameworkFilter] = useUrlArrayState('framework');
  const [statusFilter, setStatusFilter] = useUrlArrayState('status');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    let result = [...controls];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
    }
    if (frameworkFilter.length > 0) {
      result = result.filter((c) => c.frameworkRequirements.some((r) => frameworkFilter.includes(r.frameworkKey)));
    }
    if (statusFilter.length > 0) {
      result = result.filter((c) => statusFilter.includes(c.status));
    }
    result.sort((a, b) => {
      const aVal = String(a[sortKey as keyof Control] ?? '');
      const bVal = String(b[sortKey as keyof Control] ?? '');
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
    return result;
  }, [controls, search, frameworkFilter, statusFilter, sortKey, sortDir]);

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('asc'); }
  };

  const kanbanColumns = useMemo(() => statuses.map((s) => ({
    id: s, title: s.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    items: filtered.filter((c) => c.status === s),
  })), [filtered]);

  const filterValues = { search, framework: frameworkFilter, status: statusFilter } as Record<string, string | string[]>;
  const setFilterValue = (key: string, val: string | string[]) => {
    if (key === 'search') setSearch(val as string);
    else if (key === 'framework') setFrameworkFilter(val as string[]);
    else if (key === 'status') setStatusFilter(val as string[]);
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[var(--text-primary)]">Controls Library</h1>
        <Button>
          <Plus size={14} /> New control
        </Button>
      </div>

      <SavedViewsTabs
        defaultViews={defaultViews}
        customViews={[]}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <div className="flex items-center justify-between">
        <FilterBar
          filters={filtersConfig}
          values={filterValues}
          onChange={setFilterValue}
          onClear={() => { setSearch(''); setFrameworkFilter([]); setStatusFilter([]); }}
          searchPlaceholder="Search controls…"
        />
        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] radius-input p-0.5">
          <button onClick={() => setView('table')} className={`p-1.5 rounded-[4px] ${view === 'table' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <Table2 size={16} />
          </button>
          <button onClick={() => setView('board')} className={`p-1.5 rounded-[4px] ${view === 'board' ? 'bg-[var(--bg-surface)] shadow-sm' : ''}`}>
            <LayoutGrid size={16} />
          </button>
        </div>
      </div>

      {view === 'table' ? (
        <DataTable
          columns={columns}
          data={filtered}
          rowKey={(c) => c.id}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
          selected={selectedIds}
          onSelectionChange={setSelectedIds}
        />
      ) : (
        <Kanban
          columns={kanbanColumns}
          renderCard={(c) => (
            <div>
              <div className="flex items-center gap-2">
                <Badge variant={statusBadgeVariant[c.status]} size="sm">{c.status.replace(/_/g, ' ')}</Badge>
              </div>
              <p className="text-[13px] font-medium text-[var(--text-primary)] mt-1">{c.name}</p>
              <p className="text-[11px] font-mono text-[var(--text-tertiary)] mt-0.5">{c.id}</p>
              <div className="flex items-center gap-2 mt-2">
                <Avatar name={c.ownerId} size="sm" />
                <span className="text-[11px] text-[var(--text-secondary)]">{c.evidenceCount} evidence</span>
              </div>
            </div>
          )}
          onMoveItem={(id, _from, to) => {
            useEntitiesStore.getState().updateControl(id, { status: to as ControlStatus });
            addToast({ variant: 'success', message: `Control ${id} moved to ${to}` });
          }}
          getItemId={(c) => c.id}
        />
      )}

      {filtered.length === 0 && (
        <EmptyState title="No controls found" description="Try adjusting your filters." />
      )}
    </div>
  );
}