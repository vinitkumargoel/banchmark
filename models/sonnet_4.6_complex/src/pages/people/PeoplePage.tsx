import { useState, useMemo } from "react";
import { Users } from "lucide-react";
import { clsx } from "clsx";
import { PEOPLE } from "../../data/people";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { Avatar } from "../../components/ui/Avatar";
import { Badge } from "../../components/ui/Badge";
import { FilterBar } from "../../components/ui/FilterBar";
import { EmptyState } from "../../components/ui/EmptyState";
import { PersonDrawer } from "./PersonDrawer";

export default function PeoplePage() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { controls, risks, tasks } = useEntitiesStore();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return PEOPLE;
    return PEOPLE.filter((p) => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q) || p.department.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">People</h1>
        <p className="text-sm text-[var(--text-tertiary)]">{PEOPLE.length} team members</p>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar search={search} onSearchChange={setSearch} placeholder="Search people..." />
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {filtered.length === 0 ? (
          <EmptyState icon={Users} headline="No people found" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((person) => {
              const ownedControls = controls.filter((c) => c.ownerId === person.id).length;
              const ownedRisks = risks.filter((r) => r.ownerId === person.id).length;
              const assignedTasks = tasks.filter((t) => t.assigneeId === person.id && t.state !== "done").length;
              return (
                <button
                  key={person.id}
                  onClick={() => setSelectedId(person.id)}
                  className={clsx(
                    "text-left rounded-[8px] border bg-[var(--bg-surface)] p-4 hover:border-[var(--border-strong)] transition-colors",
                    person.isCurrentUser ? "border-[var(--accent)]" : "border-[var(--border)]"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Avatar name={person.name} size="lg" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)] truncate">{person.name}</span>
                        {person.isCurrentUser && <Badge variant="info">You</Badge>}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">{person.role}</p>
                      <p className="text-xs text-[var(--text-tertiary)] truncate">{person.department}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-xs text-[var(--text-tertiary)]">
                    <span>{ownedControls} controls</span>
                    <span>·</span>
                    <span>{ownedRisks} risks</span>
                    {assignedTasks > 0 && (
                      <>
                        <span>·</span>
                        <span className="text-[var(--warning-fg)] font-medium">{assignedTasks} tasks</span>
                      </>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selectedId && (
        <PersonDrawer personId={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
