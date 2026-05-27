import { useState } from "react";
import { GraduationCap, Clock, Users } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { PEOPLE } from "../../data/people";
import { Badge } from "../../components/ui/Badge";
import { Progress } from "../../components/ui/Progress";
import { FilterBar } from "../../components/ui/FilterBar";
import { EmptyState } from "../../components/ui/EmptyState";
import { Drawer } from "../../components/ui/Drawer";
import { Avatar } from "../../components/ui/Avatar";
import type { Training } from "../../types";

function CompletionDrawer({ training, onClose }: { training: Training; onClose: () => void }) {
  const completedIds = new Set(training.completions.map((c) => c.personId));
  const completed = training.completions.slice().sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  const notCompleted = PEOPLE.filter((p) => !completedIds.has(p.id));

  return (
    <Drawer open onClose={onClose} title={training.title} description={`${training.completions.length} of ${PEOPLE.length} completed`} width="460px">
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <div>
          <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-3">Completed</h3>
          {completed.length === 0 ? (
            <p className="text-sm text-[var(--text-tertiary)]">No completions yet.</p>
          ) : (
            <div className="space-y-2">
              {completed.map((c) => {
                const person = PEOPLE.find((p) => p.id === c.personId);
                return (
                  <div key={c.personId} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)]">
                    <Avatar name={person?.name ?? "?"} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[var(--text-primary)] truncate">{person?.name ?? c.personId}</p>
                      <p className="text-[10px] text-[var(--text-tertiary)]">{format(new Date(c.completedAt), "MMM d, yyyy")}</p>
                    </div>
                    {c.score !== undefined && (
                      <Badge variant={c.score >= 80 ? "success" : c.score >= 70 ? "warning" : "danger"}>{c.score}%</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {notCompleted.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-3">
              Not Completed ({notCompleted.length})
            </h3>
            <div className="space-y-2">
              {notCompleted.map((person) => (
                <div key={person.id} className="flex items-center gap-3 p-2 rounded-[6px] border border-[var(--border-subtle)] opacity-60">
                  <Avatar name={person.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[var(--text-primary)] truncate">{person.name}</p>
                    <p className="text-[10px] text-[var(--text-tertiary)]">{person.role}</p>
                  </div>
                  <Badge variant="default">Pending</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
}

export default function TrainingsPage() {
  const { trainings } = useEntitiesStore();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = search
    ? trainings.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()))
    : trainings;

  const selected = selectedId ? trainings.find((t) => t.id === selectedId) : null;

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">Training</h1>
        <p className="text-sm text-[var(--text-tertiary)]">{trainings.length} training modules</p>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar search={search} onSearchChange={setSearch} placeholder="Search trainings..." />
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {filtered.length === 0 ? (
          <EmptyState icon={GraduationCap} headline="No trainings found" />
        ) : (
          <div className="space-y-3">
            {filtered.map((training) => {
              const completionPct = Math.round((training.completions.length / PEOPLE.length) * 100);
              const daysToDeadline = Math.ceil((new Date(training.dueDate).getTime() - Date.now()) / 86400000);
              const overdue = daysToDeadline < 0;
              return (
                <button
                  key={training.id}
                  onClick={() => setSelectedId(training.id)}
                  className="w-full text-left rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <GraduationCap size={14} className="text-[var(--text-tertiary)] shrink-0" />
                        <span className="text-sm font-semibold text-[var(--text-primary)] truncate">{training.title}</span>
                        <Badge variant="default">{training.category}</Badge>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-1">{training.description}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className={clsx("text-xs font-medium", overdue ? "text-[var(--danger-fg)]" : daysToDeadline < 14 ? "text-[var(--warning-fg)]" : "text-[var(--text-tertiary)]")}>
                        {overdue ? `${Math.abs(daysToDeadline)}d overdue` : `Due in ${daysToDeadline}d`}
                      </p>
                      <p className="text-[10px] text-[var(--text-tertiary)] mt-0.5">{format(new Date(training.dueDate), "MMM d, yyyy")}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="flex-1">
                      <Progress value={completionPct} label={`${completionPct}% complete`} size="sm" />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[var(--text-tertiary)] shrink-0">
                      <span className="flex items-center gap-1">
                        <Users size={11} />
                        {training.completions.length}/{PEOPLE.length}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {training.durationMinutes}min
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <CompletionDrawer training={selected} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
