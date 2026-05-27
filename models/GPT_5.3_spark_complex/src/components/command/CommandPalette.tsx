import { createPortal } from 'react-dom';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShallow } from 'zustand/shallow';
import { useUiStore } from '@/stores/ui';
import { useEntitiesStore } from '@/stores/entities';
import { useShortcut } from '@/hooks/useKeyboardShortcut';
import { fuzzyRank } from '@/hooks/useFuzzyMatch';

interface Entry {
  id: string;
  label: string;
  shortcut?: string;
  kind: 'entity' | 'action' | 'route';
  payload: string;
}

const routes = [
  { path: '/app/controls', label: 'Controls' },
  { path: '/app/risks', label: 'Risks' },
  { path: '/app/vendors', label: 'Vendors' },
  { path: '/app/audits', label: 'Audits' },
  { path: '/app/incidents', label: 'Incidents' },
  { path: '/app/policies', label: 'Policies' },
  { path: '/app/tasks', label: 'Tasks' },
  { path: '/app/frameworks', label: 'Frameworks' },
  { path: '/app/reports', label: 'Reports' },
];

const actions = [
  { label: 'Create control', payload: '/app/controls/new', shortcut: '>create-control' },
  { label: 'Create risk', payload: '/app/risks/new', shortcut: '>create-risk' },
  { label: "Open today's tasks", payload: '/app/tasks', shortcut: '>tasks' },
  { label: 'Toggle theme', payload: 'toggle-theme', shortcut: '>toggle-theme' },
  { label: 'Toggle density', payload: 'toggle-density', shortcut: '>toggle-density' },
];

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useUiStore((state) => state.commandPaletteOpen);
  const setOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const controls = useEntitiesStore(useShallow((state) => Object.values(state.controls)));
  const risks = useEntitiesStore(useShallow((state) => Object.values(state.risks)));
  const recent = useUiStore((state) => state.recentEntities);
  const addRecent = useUiStore((state) => state.addRecentEntity);
  const setTheme = useUiStore((state) => state.setTheme);
  const setDensity = useUiStore((state) => state.setDensity);
  const theme = useUiStore((state) => state.theme);
  const density = useUiStore((state) => state.density);

  const controlValues = controls;
  const riskValues = risks;

  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);

  useShortcut([
    {
      key: '/',
      action: () => {
        setOpen(true);
      },
    },
  ]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setIndex(0);
    }
  }, [open]);

  const scopedEntries = useMemo(() => {
    const items: Entry[] = [];

    for (const control of controlValues) {
      items.push({ id: control.id, label: `${control.id} ${control.name}`, kind: 'entity', payload: `control:${control.id}` });
    }

    for (const risk of riskValues) {
      items.push({ id: risk.id, label: `${risk.id} ${risk.title}`, kind: 'entity', payload: `risk:${risk.id}` });
    }

    for (const action of actions) {
      items.push({
        id: `action-${action.label}`,
        label: action.label,
        kind: 'action',
        payload: action.payload,
        shortcut: action.shortcut,
      });
    }

    for (const route of routes) {
      items.push({ id: `route-${route.path}`, label: route.label, kind: 'route', payload: route.path });
    }

    return items;
  }, [controlValues, riskValues]);

  const ranked = useMemo(() => fuzzyRank(scopedEntries, query, (entry) => entry.label), [query, scopedEntries]);
  const visible = query ? ranked : scopedEntries.map((entry) => ({ item: entry, score: 0 }));

  const selectEntry = (entry: Entry) => {
    if (entry.kind === 'route') {
      navigate(entry.payload);
    }

    if (entry.kind === 'action') {
      if (entry.payload === 'toggle-theme') {
        setTheme(theme === 'dark' ? 'light' : 'dark');
      } else if (entry.payload === 'toggle-density') {
        setDensity(density === 'compact' ? 'comfortable' : 'compact');
      } else {
        navigate(entry.payload);
      }
    }

    if (entry.kind === 'entity') {
      const [type, id] = entry.payload.split(':') as ['control' | 'risk', string];
      if (type === 'control') {
        navigate('/app/controls', { state: { openDrawer: `control:${id}` } as never });
      }
      if (type === 'risk') {
        navigate('/app/risks', { state: { openDrawer: `risk:${id}` } as never });
      }
      addRecent({ id, type, label: entry.label });
    }

    setOpen(false);
  };

  if (!open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[90] bg-[var(--bg-overlay)]">
      <div className="mx-auto mt-[8vh] flex w-[min(760px,95vw)] flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-overlay)]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoFocus
          className="h-12 border-b border-[var(--border)] bg-[var(--bg-surface)] px-3 text-sm"
          placeholder="Search or jump to…"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false);
            }
            if (event.key === 'ArrowDown') {
              setIndex((prev) => (prev + 1) % visible.length);
            }
            if (event.key === 'ArrowUp') {
              setIndex((prev) => (prev === 0 ? visible.length - 1 : prev - 1));
            }
            if (event.key === 'Enter') {
              const chosen = visible[index]?.item;
              if (chosen) {
                selectEntry(chosen);
              }
            }
            if (event.metaKey && /[1-9]/.test(event.key)) {
              const direct = Number(event.key) - 1;
              const chosen = visible[direct];
              if (chosen) {
                selectEntry(chosen.item);
              }
            }
          }}
        />
        <section className="max-h-[60vh] overflow-auto p-3 text-sm">
          <div className="grid gap-2">
            {!query ? (
              <>
                <div className="text-xs text-[var(--text-tertiary)]">Recent</div>
                {recent.length ? (
                  recent.map((item) => (
                    <button
                      key={item.id}
                      onClick={() =>
                        selectEntry({ id: item.id, kind: 'entity', payload: `${item.type}:${item.id}`, label: item.label })
                      }
                      className="rounded border border-[var(--border)] p-2 text-left"
                    >
                      {item.label}
                    </button>
                  ))
                ) : (
                  <div className="text-xs text-[var(--text-secondary)]">No recent entities yet</div>
                )}
                <div className="text-xs text-[var(--text-tertiary)]">Quick actions</div>
                {actions.map((action) => (
                  <button
                    key={action.label}
                    className="rounded border border-[var(--border)] p-2 text-left"
                    onClick={() =>
                      selectEntry({ id: action.label, label: action.label, kind: 'action', payload: action.payload })
                    }
                  >
                    {action.label}
                  </button>
                ))}
              </>
            ) : null}
            {visible.slice(0, 12).map((entry, entryIndex) => (
              <button
                key={entry.item.id}
                className={
                  entryIndex === index
                    ? 'rounded border border-[var(--accent)] p-2 text-left'
                    : 'rounded border border-[var(--border)] p-2 text-left'
                }
                onClick={() => selectEntry(entry.item)}
              >
                {entry.item.label}
              </button>
            ))}
          </div>
        </section>
      </div>
      <button className="sr-only" onClick={() => setOpen(false)}>
        Close
      </button>
    </div>,
    document.body,
  );
}
