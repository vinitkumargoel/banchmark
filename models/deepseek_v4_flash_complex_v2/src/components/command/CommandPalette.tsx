/* file: src/components/command/CommandPalette.tsx */

import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { useUiStore } from '../../stores/uiStore.ts';
import { useEntitiesStore } from '../../stores/entitiesStore.ts';
import { Badge } from '../ui/Badge.tsx';
import { KbdHint } from '../ui/KbdHint.tsx';

interface Result {
  id: string; type: 'entity' | 'action' | 'nav' | 'header';
  label: string; description?: string; onSelect: () => void;
}

function fuzzyScore(q: string, t: string): number {
  const query = q.toLowerCase();
  const text = t.toLowerCase();
  if (text === query) return 100;
  if (text.startsWith(query)) return 80;
  if (text.includes(query)) return 60;
  let score = 0; let qi = 0;
  for (let i = 0; i < text.length && qi < query.length; i++) {
    if (text[i] === query[qi]) { score += 10; qi++; }
  }
  return qi === query.length ? score : 0;
}

const navRoutes = [
  { path: '/app', label: 'Overview' }, { path: '/app/controls', label: 'Controls' },
  { path: '/app/evidence', label: 'Evidence' }, { path: '/app/risks', label: 'Risks' },
  { path: '/app/vendors', label: 'Vendors' }, { path: '/app/audits', label: 'Audits' },
  { path: '/app/incidents', label: 'Incidents' }, { path: '/app/policies', label: 'Policies' },
  { path: '/app/tasks', label: 'Tasks' }, { path: '/app/people', label: 'People' },
  { path: '/app/reports', label: 'Reports' }, { path: '/app/settings', label: 'Settings' },
  { path: '/app/frameworks', label: 'Frameworks' }, { path: '/app/trainings', label: 'Trainings' },
];

export function CommandPalette() {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const commandPaletteOpen = useUiStore((s) => s.commandPaletteOpen);
  const setCommandPaletteOpen = useUiStore((s) => s.setCommandPaletteOpen);
  const recentEntities = useUiStore((s) => s.recentEntities);
  const controls = useEntitiesStore((s) => s.controls);
  const risks = useEntitiesStore((s) => s.risks);
  const theme = useUiStore((s) => s.theme);
  const density = useUiStore((s) => s.density);
  const setTheme = useUiStore((s) => s.setTheme);
  const setDensity = useUiStore((s) => s.setDensity);

  const close = useCallback(() => setCommandPaletteOpen(false), [setCommandPaletteOpen]);

  useEffect(() => {
    if (commandPaletteOpen) { setQuery(''); setActiveIndex(0); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [commandPaletteOpen]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCommandPaletteOpen(!commandPaletteOpen); }
      if (e.key === 'Escape' && commandPaletteOpen) close();
    };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [commandPaletteOpen, setCommandPaletteOpen, close]);

  const results = useMemo((): Result[] => {
    if (!query) {
      const recent: Result[] = recentEntities.slice(0, 5).map((e) => ({
        id: `r-${e.id}`, type: 'entity', label: e.label, description: e.type,
        onSelect: () => { navigate(`/app/${e.type}s`); close(); },
      }));
      const actions: Result[] = [
        { id: 'a1', type: 'action', label: 'Create control', onSelect: () => { navigate('/app/controls/new'); close(); } },
        { id: 'a2', type: 'action', label: 'Create risk', onSelect: () => { navigate('/app/risks/new'); close(); } },
        { id: 'a3', type: 'action', label: 'Toggle theme', onSelect: () => { setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'); close(); } },
        { id: 'a4', type: 'action', label: 'Toggle density', onSelect: () => { setDensity(density === 'compact' ? 'comfortable' : 'compact'); close(); } },
      ];
      const nav: Result[] = navRoutes.map((r) => ({
        id: `n-${r.path}`, type: 'nav', label: r.label,
        onSelect: () => { navigate(r.path); close(); },
      }));
      return [
        ...(recent.length > 0 ? [{ id: 'h1', type: 'header' as const, label: 'Recent', onSelect: () => {} }, ...recent] : []),
        { id: 'h2', type: 'header' as const, label: 'Quick actions', onSelect: () => {} }, ...actions,
        { id: 'h3', type: 'header' as const, label: 'Navigation', onSelect: () => {} }, ...nav,
      ];
    }
    const scope = query.startsWith('>') ? 'action' : query.startsWith('#') ? 'entity' : query.startsWith('/') ? 'nav' : null;
    const clean = scope ? query.slice(1).trim() : query;
    const scored: { item: Result; score: number }[] = [];
    if (!scope || scope === 'entity') {
      for (const c of controls) { const s = fuzzyScore(clean, `${c.id} ${c.name}`); if (s > 0) scored.push({ item: { id: c.id, type: 'entity', label: c.name, description: c.id, onSelect: () => { navigate('/app/controls'); close(); } }, score: s }); }
      for (const r of risks) { const s = fuzzyScore(clean, `${r.id} ${r.title}`); if (s > 0) scored.push({ item: { id: r.id, type: 'entity', label: r.title, description: r.id, onSelect: () => { navigate('/app/risks'); close(); } }, score: s }); }
    }
    if (!scope || scope === 'action') {
      const actionPairs: [string, string][] = [['Create control', '/app/controls/new'], ['Create risk', '/app/risks/new']];
      for (const [l, p] of actionPairs) {
        const s = fuzzyScore(clean, l); if (s > 0) scored.push({ item: { id: `a-${l}`, type: 'action', label: l, onSelect: () => { navigate(p); close(); } }, score: s });
      }
    }
    if (!scope || scope === 'nav') {
      for (const r of navRoutes) { const s = fuzzyScore(clean, r.label); if (s > 0) scored.push({ item: { id: `n-${r.path}`, type: 'nav', label: r.label, onSelect: () => { navigate(r.path); close(); } }, score: s }); }
    }
    return scored.sort((a, b) => b.score - a.score).slice(0, 10).map((s) => s.item);
  }, [query, recentEntities, controls, risks, navigate, theme, density, setTheme, setDensity, close]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && results[activeIndex]) results[activeIndex]!.onSelect();
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-[var(--bg-overlay)]" onClick={close} />
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.18 }}
            className="relative w-[560px] max-w-[90vw] bg-[var(--bg-surface)] border border-[var(--border)] radius-modal shadow-overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)]">
              <Search size={16} className="text-[var(--text-tertiary)]" />
              <input ref={inputRef} value={query} onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }} onKeyDown={handleKey}
                placeholder="Search or jump to…"
                className="flex-1 text-[14px] bg-transparent border-none outline-none text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]" />
              <KbdHint keys={['Esc']} />
            </div>
            <div className="max-h-[360px] overflow-y-auto">
              {results.length === 0
                ? <div className="px-4 py-6 text-center text-[13px] text-[var(--text-tertiary)]">No results</div>
                : results.map((r, i) =>
                    r.type === 'header' ? (
                      <div key={r.id} className="px-4 py-1.5 text-[11px] uppercase tracking-[0.06em] text-[var(--text-tertiary)] font-medium">{r.label}</div>
                    ) : (
                      <div key={r.id} onClick={r.onSelect}
                        className={`flex items-center gap-3 px-4 py-2 cursor-pointer transition-colors ${i === activeIndex ? 'bg-[var(--bg-surface-2)]' : 'hover:bg-[var(--bg-surface-2)]'}`}>
                        <div className="flex-1 min-w-0">
                          <div className="text-[13px] text-[var(--text-primary)] truncate">{r.label}</div>
                          {r.description && <div className="text-[11px] text-[var(--text-tertiary)]">{r.description}</div>}
                        </div>
                        <Badge size="sm">{r.type}</Badge>
                        <span className="text-[10px] text-[var(--text-tertiary)] font-mono">⌘{i + 1}</span>
                      </div>
                    ),
                  )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}