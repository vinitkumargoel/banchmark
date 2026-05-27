import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';
import { DataTable, type Column } from '@/components/composites/DataTable';
import { FilterBar } from '@/components/composites/FilterBar';
import { SavedViewsTabs } from '@/components/composites/SavedViewsTabs';
import { Kanban } from '@/components/composites/Kanban';
import { ControlStatusBadge, EntityId } from '@/components/grc/Tokens';
import { useEntitiesStore } from '@/stores/entities';
import { useShallow } from 'zustand/shallow';
import { useUiStore, type SavedView } from '@/stores/ui';
import { useUrlState } from '@/hooks/useUrlState';
import type { Control, ControlStatus, FrameworkKey } from '@/types/domain';

const boardColumns = [
  { id: 'not_started', title: 'Not started' },
  { id: 'in_progress', title: 'In progress' },
  { id: 'implemented', title: 'Implemented' },
  { id: 'needs_review', title: 'Needs review' },
  { id: 'failing', title: 'Failing' },
] as const;

export function ControlsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const people = useEntitiesStore((state) => state.people);
  const frameworks = useEntitiesStore(useShallow((state) => Object.values(state.frameworks)));
  const createControl = useEntitiesStore((state) => state.createControl);
  const bulkUpdate = useEntitiesStore((state) => state.bulkUpdateControls);
  const markNeedReview = useEntitiesStore((state) => state.markControlsNeedsReview);
  const archiveControls = useEntitiesStore((state) => state.archiveControls);
  const setControlStatus = useEntitiesStore((state) => state.setControlStatus);
  const setOpenDrawer = useUiStore((state) => state.setOpenDrawer);
  const setSavedViews = useUiStore((state) => state.setSavedViews);
  const views = useUiStore((state) => state.savedViews.controls ?? []);
  const { showToast } = useToast();

  const url = useUrlState({
    mode: 'table',
    owner: '',
    framework: '',
    status: '',
    search: '',
    sort: 'id',
    direction: 'asc',
  });

  const [selected, setSelected] = useState<string[]>([]);
  const [createOpen, setCreateOpen] = useState(location.pathname.includes('/new'));
  const isTable = url.state.mode === 'table';
  const sortBy = url.state.sort as keyof Control & string;
  const direction = url.state.direction === 'desc' ? 'desc' : 'asc';

  const filtered = useMemo(() => {
    const term = url.state.search.toLowerCase();
    return controls
      .filter((control) => {
        const searchHit =
          `${control.id} ${control.name}`.toLowerCase().includes(term) ||
          control.framework_requirements.some((req) => req.requirementId.toLowerCase().includes(term));
        const ownerMatch = !url.state.owner || control.ownerId === url.state.owner;
        const frameworkMatch =
          !url.state.framework ||
          control.framework_requirements.some((req) => req.frameworkId === (url.state.framework as FrameworkKey));
        const statusMatch = !url.state.status || control.status === url.state.status;
        return searchHit && ownerMatch && frameworkMatch && statusMatch;
      })
      .sort((left, right) => {
        const l = left[sortBy];
        const r = right[sortBy];
        const a = l as string | number;
        const b = r as string | number;
        return direction === 'asc' ? (a > b ? 1 : -1) : (a > b ? -1 : 1);
      });
  }, [controls, sortBy, direction, url.state.search, url.state.owner, url.state.framework, url.state.status]);

  const columns: Column<Control>[] = [
    { id: 'id', title: 'ID', sortable: true, render: (row) => <EntityId id={row.id} /> },
    { id: 'name', title: 'Name', sortable: true, render: (row) => row.name },
    {
      id: 'ownerId',
      title: 'Owner',
      sortable: true,
      render: (row) => <Avatar name={people[row.ownerId]?.name ?? 'Unassigned'} size={20} />,
    },
    { id: 'status', title: 'Status', sortable: true, render: (row) => <ControlStatusBadge status={row.status} /> },
    { id: 'evidenceCount', title: 'Evidence', sortable: true, render: (row) => row.evidenceCount },
  ];

  const board = boardColumns.map((column) => ({
    ...column,
    items: filtered.filter((control) => control.status === column.id),
  }));

  const tableSection = (
    <>
      <DataTable
        data={filtered}
        columns={columns}
        rowKey="id"
        selected={selected}
        onSelect={(rows, append, range) => {
          setSelected((current) => {
            if (range) {
              const allIds = filtered.map((row) => row.id);
              return allIds.length === current.length ? [] : allIds;
            }
            if (!rows.length) {
              return [];
            }
            if (!append) {
              return rows;
            }
            const next = new Set(current);
            const rowId = rows[0];
            if (!rowId) {
              return current;
            }
            if (next.has(rowId)) {
              next.delete(rowId);
            } else {
              next.add(rowId);
            }
            return [...next];
          });
        }}
        onSort={(column, nextDirection) => {
          url.setState({ sort: column, direction: nextDirection });
        }}
        sortBy={sortBy}
        direction={direction}
        visibleColumns={['id', 'name', 'status', 'ownerId', 'evidenceCount']}
      />
      {selected.length > 0 ? (
        <div className="fixed right-0 bottom-4 left-0 mx-auto flex w-fit gap-2 rounded bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-overlay)]">
          <button
            onClick={() => {
              bulkUpdate(selected, 'person-02', 'person-01');
              showToast('Reassigned selected controls', 'success');
              setSelected([]);
            }}
            className="rounded border border-[var(--border)] px-2 py-1"
          >
            Reassign owner
          </button>
          <button
            onClick={() => {
              markNeedReview(selected, 'person-01');
              showToast('Marked as needs review', 'success');
              setSelected([]);
            }}
            className="rounded border border-[var(--border)] px-2 py-1"
          >
            Mark needs review
          </button>
          <button
            onClick={() => {
              archiveControls(selected);
              showToast('Archived selected controls', 'success');
              setSelected([]);
            }}
            className="rounded border border-[var(--border)] px-2 py-1"
          >
            Archive
          </button>
          <button onClick={() => setSelected([])} className="rounded border border-[var(--border)] px-2 py-1">
            Clear
          </button>
        </div>
      ) : null}
    </>
  );

  const kanbanSection = (
    <Kanban
      columns={board}
      onReorder={(columnId, itemId, destinationColumnId) => {
        setControlStatus(itemId, destinationColumnId as ControlStatus, 'person-01');
      }}
      renderCard={(control) => (
        <button
          className="w-full text-left"
          onClick={() => {
            const drawerId = `control:${control.id}`;
            setOpenDrawer(drawerId);
            navigate('/app/controls', { state: { openDrawer: drawerId }, replace: true });
          }}
        >
          <div className="font-mono">{control.id}</div>
          <div className="text-xs">{control.name}</div>
        </button>
      )}
    />
  );

  return (
    <div className="space-y-3">
      <div className="mb-2 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Controls</h1>
        <Button
          onClick={() => {
            setCreateOpen(true);
            navigate('/app/controls/new', { state: { backgroundLocation: location } as never });
          }}
        >
          New control
        </Button>
      </div>

      <FilterBar
        searchValue={url.state.search}
        onSearch={(value) => url.setState({ search: value })}
        chips={[
          {
            key: 'framework',
            options: frameworks.map((item) => ({ id: item.id, label: item.name })),
            value: url.state.framework ? [url.state.framework] : [],
            onChange: (value) => url.setState({ framework: value[0] ?? '' }),
          },
          {
            key: 'owner',
            options: Object.values(people).map((person) => ({ id: person.id, label: person.name })),
            value: url.state.owner ? [url.state.owner] : [],
            onChange: (value) => url.setState({ owner: value[0] ?? '' }),
          },
          {
            key: 'status',
            options: [
              { id: '', label: 'All' },
              { id: 'not_started', label: 'Not started' },
              { id: 'in_progress', label: 'In progress' },
              { id: 'implemented', label: 'Implemented' },
              { id: 'needs_review', label: 'Needs review' },
              { id: 'failing', label: 'Failing' },
            ],
            value: url.state.status ? [url.state.status] : [],
            onChange: (value) => url.setState({ status: value[0] ?? '' }),
          },
        ]}
      />

      <SavedViewsTabs
        views={views as SavedView[]}
        current={views[0]?.id ?? 'all'}
        onChange={() => undefined}
        onAdd={() => {
          setSavedViews('controls', [
            ...views,
            {
              id: `view-${Date.now()}`,
              scope: 'controls',
              name: 'Custom view',
              filters: { ...url.state },
            },
          ]);
          showToast('Saved view created', 'success');
        }}
      />

      <div className="text-sm">
        <button
          onClick={() => {
            const mode = isTable ? 'kanban' : 'table';
            url.setState({ mode });
          }}
          className="rounded border border-[var(--border)] px-2 py-1"
        >
          View: {isTable ? 'Table' : 'Kanban'}
        </button>
      </div>

      {isTable ? tableSection : kanbanSection}

      <Dialog
        open={createOpen}
        title="Create control"
        onClose={() => {
          setCreateOpen(false);
          navigate('/app/controls', { replace: true });
        }}
      >
        <CreateControlForm
          people={Object.values(people)}
          onCreate={(control) => {
            createControl(control);
            setCreateOpen(false);
            showToast('Control created', 'success');
            navigate('/app/controls', { replace: true });
          }}
          onCancel={() => {
            setCreateOpen(false);
            navigate('/app/controls', { replace: true });
          }}
        />
      </Dialog>
    </div>
  );
}

interface NewControlFormProps {
  people: Array<{ id: string; name: string }>;
  onCreate: (control: Omit<Control, 'activity' | 'evidenceCount'>) => void;
  onCancel: () => void;
}

function CreateControlForm({ people, onCreate, onCancel }: NewControlFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [frameworkId, setFrameworkId] = useState<FrameworkKey>('soc2');
  const [ownerId, setOwnerId] = useState(people[0]?.id ?? 'person-01');
  const now = new Date().toISOString();

  return (
    <form
      className="space-y-2 text-sm"
      onSubmit={(event) => {
        event.preventDefault();
        onCreate({
          id: `CTL-${Date.now()}`,
          ownerId,
          framework_requirements: [{ frameworkId, requirementId: `${frameworkId.toUpperCase()}-CC1` }],
          name,
          status: 'not_started',
          lastReviewed: null,
          nextReview: null,
          description,
          implementationGuidance: '',
          testProcedure: '',
          createdAt: now,
          updatedAt: now,
          createdBy: 'person-01',
        });
      }}
    >
      <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" />
      <Textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Description" />
      <select
        className="h-9 w-full rounded border border-[var(--border)]"
        value={frameworkId}
        onChange={(event) => setFrameworkId(event.target.value as FrameworkKey)}
      >
        <option value="soc2">SOC 2</option>
        <option value="iso27001">ISO 27001</option>
        <option value="hipaa">HIPAA</option>
        <option value="gdpr">GDPR</option>
        <option value="pci_dss">PCI DSS</option>
      </select>
      <select
        className="h-9 w-full rounded border border-[var(--border)]"
        value={ownerId}
        onChange={(event) => setOwnerId(event.target.value)}
      >
        {people.map((person) => (
          <option key={person.id} value={person.id}>
            {person.name}
          </option>
        ))}
      </select>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Create</Button>
      </div>
    </form>
  );
}
