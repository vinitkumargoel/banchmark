import { useState, useMemo, useCallback } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useUrlState } from '../hooks/useUrlState';
import { useEntitiesStore } from '../stores/useEntitiesStore';
import { useUiStore } from '../stores/useUiStore';
import { DataTable, type Column } from '../components/ui/DataTable';
import { FilterBar } from '../components/ui/FilterBar';
import { SavedViewsTabs } from '../components/ui/SavedViewsTabs';
import { Kanban } from '../components/ui/Kanban';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { Dialog } from '../components/ui/Dialog';
import { StatusBadge } from '../components/grc/StatusBadge';
import { FrameworkChips } from '../components/grc/FrameworkChips';
import type { Control, ControlStatus } from '../types';
import { format } from 'date-fns';
import { ControlDetailDrawer } from './ControlDetail';

const savedViews = [
  { id: 'all', name: 'All' },
  { id: 'mine', name: 'My controls' },
  { id: 'failing', name: 'Failing' },
  { id: 'no-evidence', name: 'No evidence' },
  { id: 'custom-1', name: 'Needs review' },
  { id: 'custom-2', name: 'SOC 2 in progress' },
];

const kanbanColumns: { id: ControlStatus; label: string }[] = [
  { id: 'not_started', label: 'Not Started' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'implemented', label: 'Implemented' },
  { id: 'needs_review', label: 'Needs Review' },
  { id: 'failing', label: 'Failing' },
];

export default function Controls() {
  const location = useLocation();
  const navigate = useNavigate();
  const people = useEntitiesStore((s) => s.people);
  const updateControl = useEntitiesStore((s) => s.updateControl);
  const density = useUiStore((s) => s.density);

  const [search, setSearch] = useUrlState<string>({ param: 'q', defaultValue: '' });
  const [viewMode, setViewMode] = useUrlState<string>({ param: 'view', defaultValue: 'table' }) as [string, (v: string) => void];
  const [activeView, setActiveView] = useState('all');
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [drawerControlId, setDrawerControlId] = useState<string | null>(null);
  const [showBulkDialog, setShowBulkDialog] = useState<'reassign' | 'review' | 'archive' | null>(null);

  const allControls = useEntitiesStore((s) => s.controls);

  const filteredControls = useMemo(() => {
    let filtered = allControls;

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.controlId.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q),
      );
    }

    if (activeView === 'mine') {
      filtered = filtered.filter((c) => c.ownerId === 'p1');
    } else if (activeView === 'failing') {
      filtered = filtered.filter((c) => c.status === 'failing');
    } else if (activeView === 'no-evidence') {
      filtered = filtered.filter((c) => c.evidenceCount === 0);
    } else if (activeView === 'custom-1') {
      filtered = filtered.filter((c) => c.status === 'needs_review');
    } else if (activeView === 'custom-2') {
      filtered = filtered.filter(
        (c) =>
          c.frameworkRequirements.some((fr) => fr.frameworkKey === 'soc2') &&
          c.status === 'in_progress',
      );
    }

    return filtered;
  }, [allControls, search, activeView]);

  const handleRowClick = useCallback((control: Control) => {
    setDrawerControlId(control.id);
    const params = new URLSearchParams(location.search);
    params.set('drawer', `control:${control.controlId}`);
    navigate({ search: params.toString() }, { replace: true });
  }, [location.search, navigate]);

  const columns: Column<Control>[] = useMemo(
    () => [
      {
        id: 'controlId',
        header: 'ID',
        sortable: true,
        width: '100px',
        render: (c) => (
          <span className="font-mono text-[12px] text-[var(--text-secondary)]">{c.controlId}</span>
        ),
      },
      {
        id: 'name',
        header: 'Name',
        sortable: true,
        render: (c) => <span className="font-medium text-[var(--text-primary)]">{c.name}</span>,
      },
      {
        id: 'frameworks',
        header: 'Frameworks',
        render: (c) => (
          <FrameworkChips
            frameworks={[...new Set(c.frameworkRequirements.map((fr) => fr.frameworkKey))]}
          />
        ),
      },
      {
        id: 'status',
        header: 'Status',
        sortable: true,
        width: '120px',
        render: (c) => <StatusBadge status={c.status} />,
      },
      {
        id: 'owner',
        header: 'Owner',
        sortable: true,
        width: '120px',
        render: (c) => {
          const owner = people.find((p) => p.id === c.ownerId);
          return owner ? (
            <div className="flex items-center gap-1.5">
              <Avatar name={owner.name} size="sm" />
              <span className="text-[var(--text-secondary)] truncate">{owner.name.split(' ')[0]}</span>
            </div>
          ) : null;
        },
      },
      {
        id: 'evidenceCount',
        header: 'Evidence',
        sortable: true,
        width: '80px',
        render: (c) => (
          <span className="tabular-nums text-[var(--text-secondary)]">{c.evidenceCount}</span>
        ),
      },
      {
        id: 'lastReviewed',
        header: 'Last Reviewed',
        sortable: true,
        width: '110px',
        render: (c) => (
          <span className="text-[var(--text-secondary)] text-[12px]">
            {format(new Date(c.lastReviewed), 'MMM d, yyyy')}
          </span>
        ),
      },
      {
        id: 'nextReview',
        header: 'Next Review',
        sortable: true,
        width: '110px',
        render: (c) => {
          const date = new Date(c.nextReview);
          const isPast = date < new Date();
          return (
            <span className={`text-[12px] ${isPast ? 'text-[var(--danger-fg)]' : 'text-[var(--text-secondary)]'}`}>
              {format(date, 'MMM d, yyyy')}
            </span>
          );
        },
      },
    ],
    [people],
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Controls</h1>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">
            {filteredControls.length} controls
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setViewMode(viewMode === 'table' ? 'board' : 'table')}
          >
            {viewMode === 'table' ? 'Board' : 'Table'}
          </Button>
          <Button size="sm" onClick={() => navigate('/app/controls/new')}>
            <Plus className="h-3.5 w-3.5" />
            New control
          </Button>
        </div>
      </div>

      <SavedViewsTabs
        views={savedViews}
        activeViewId={activeView}
        onViewChange={setActiveView}
        onSaveView={(name) => {
          savedViews.push({ id: `custom-${Date.now()}`, name });
        }}
      />

      <div className="mt-3">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search controls…"
          filters={[]}
          onFilterRemove={() => {}}
        />
      </div>

      <div className="mt-4">
        {viewMode === 'table' ? (
          <DataTable
            columns={columns}
            data={filteredControls}
            keyExtractor={(c) => c.id}
            selectedKeys={selectedKeys}
            onSelectionChange={setSelectedKeys}
            density={density}
            onRowClick={handleRowClick}
            emptyMessage="No controls match your filters"
          />
        ) : (
          <Kanban
            columns={kanbanColumns.map((col) => ({
              id: col.id,
              label: col.label,
              items: filteredControls.filter((c) => c.status === col.id),
            }))}
            keyExtractor={(c) => c.id}
            renderItem={(c) => (
              <div>
                <div className="font-mono text-[11px] text-[var(--text-tertiary)] mb-1">{c.controlId}</div>
                <div className="text-[13px] font-medium text-[var(--text-primary)] mb-2">{c.name}</div>
                <div className="flex items-center justify-between">
                  <StatusBadge status={c.status} />
                  {people.find((p) => p.id === c.ownerId) && (
                    <Avatar name={people.find((p) => p.id === c.ownerId)!.name} size="sm" />
                  )}
                </div>
              </div>
            )}
            onDragEnd={(itemId, _from, to) => {
              const ctrl = allControls.find((c) => c.id === itemId);
              if (ctrl) {
                updateControl(itemId, { status: to as ControlStatus });
              }
            }}
          />
        )}
      </div>

      {/* Bulk actions bar */}
      {selectedKeys.size > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] shadow-lg">
          <span className="text-[13px] text-[var(--text-secondary)]">
            {selectedKeys.size} selected
          </span>
          <Button variant="secondary" size="sm" onClick={() => setShowBulkDialog('reassign')}>
            Reassign owner
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setShowBulkDialog('review')}>
            Mark needs review
          </Button>
          <Button variant="danger" size="sm" onClick={() => setShowBulkDialog('archive')}>
            Archive
          </Button>
        </div>
      )}

      {/* Bulk action dialogs */}
      <Dialog
        open={showBulkDialog === 'reassign'}
        onClose={() => setShowBulkDialog(null)}
        title="Reassign owner"
      >
        <p className="text-[13px] text-[var(--text-secondary)] mb-4">
          Select a new owner for {selectedKeys.size} controls.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setShowBulkDialog(null)}>Cancel</Button>
          <Button onClick={() => {
            useUiStore.getState().addToast({ variant: 'success', message: `${selectedKeys.size} controls reassigned` });
            setSelectedKeys(new Set());
            setShowBulkDialog(null);
          }}>Confirm</Button>
        </div>
      </Dialog>

      <Dialog
        open={showBulkDialog === 'review'}
        onClose={() => setShowBulkDialog(null)}
        title="Mark needs review"
      >
        <p className="text-[13px] text-[var(--text-secondary)] mb-4">
          Mark {selectedKeys.size} controls as needing review.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setShowBulkDialog(null)}>Cancel</Button>
          <Button onClick={() => {
            selectedKeys.forEach((id) => updateControl(id, { status: 'needs_review' }));
            useUiStore.getState().addToast({ variant: 'success', message: `${selectedKeys.size} controls marked for review` });
            setSelectedKeys(new Set());
            setShowBulkDialog(null);
          }}>Confirm</Button>
        </div>
      </Dialog>

      <Dialog
        open={showBulkDialog === 'archive'}
        onClose={() => setShowBulkDialog(null)}
        title="Archive controls"
      >
        <p className="text-[13px] text-[var(--text-secondary)] mb-4">
          Archive {selectedKeys.size} controls? They will no longer appear in active views.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setShowBulkDialog(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => {
            useUiStore.getState().addToast({ variant: 'success', message: `${selectedKeys.size} controls archived` });
            setSelectedKeys(new Set());
            setShowBulkDialog(null);
          }}>Archive</Button>
        </div>
      </Dialog>

      {/* Control detail drawer */}
      {drawerControlId && (
        <ControlDetailDrawer
          controlId={drawerControlId}
          onClose={() => {
            setDrawerControlId(null);
            const params = new URLSearchParams(location.search);
            params.delete('drawer');
            navigate({ search: params.toString() }, { replace: true });
          }}
        />
      )}

      {/* Route modal for new control */}
      <Routes>
        <Route
          path="new"
          element={
            <Dialog open onClose={() => navigate('/app/controls')} title="New Control">
              <p className="text-[13px] text-[var(--text-secondary)]">
                Create a new control. This form will be fully implemented in a future slice.
              </p>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="secondary" onClick={() => navigate('/app/controls')}>Cancel</Button>
                <Button onClick={() => {
                  useUiStore.getState().addToast({ variant: 'success', message: 'Control created' });
                  navigate('/app/controls');
                }}>Create</Button>
              </div>
            </Dialog>
          }
        />
      </Routes>
    </div>
  );
}
