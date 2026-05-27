import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { Badge } from "../../components/ui/Badge";
import { FilterBar } from "../../components/ui/FilterBar";
import { EmptyState } from "../../components/ui/EmptyState";
import { PEOPLE } from "../../data/people";
import type { PolicyState } from "../../types";

const STATE_VARIANT: Record<PolicyState, "default" | "info" | "warning" | "success" | "danger"> = {
  draft: "default",
  in_review: "warning",
  approved: "info",
  published: "success",
  retired: "danger",
};
const STATE_LABELS: Record<PolicyState, string> = {
  draft: "Draft", in_review: "In Review", approved: "Approved", published: "Published", retired: "Retired",
};

export default function PoliciesPage() {
  const { policies } = useEntitiesStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const grouped = useMemo(() => {
    const q = search.toLowerCase();
    const filtered = q
      ? policies.filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      : policies;

    const groups: Record<string, typeof filtered> = {};
    for (const p of filtered) {
      if (!groups[p.category]) groups[p.category] = [];
      groups[p.category]?.push(p);
    }
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [policies, search]);

  const total = policies.length;
  const published = policies.filter((p) => p.state === "published").length;

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">Policies</h1>
        <p className="text-sm text-[var(--text-tertiary)]">{published} of {total} published</p>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          placeholder="Search policies..."
        />
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {grouped.length === 0 ? (
          <EmptyState icon={FileText} headline="No policies found" />
        ) : (
          grouped.map(([category, items]) => (
            <div key={category}>
              <h2 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wide mb-2">{category}</h2>
              <div className="space-y-2">
                {items.map((policy) => {
                  const owner = PEOPLE.find((p) => p.id === policy.ownerId);
                  const daysToReview = Math.ceil((new Date(policy.nextReviewAt).getTime() - Date.now()) / 86400000);
                  return (
                    <button
                      key={policy.id}
                      onClick={() => navigate(`/app/policies/${policy.id}`)}
                      className="w-full text-left rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 hover:border-[var(--border-strong)] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText size={14} className="text-[var(--text-tertiary)] shrink-0" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-[var(--text-primary)] truncate">{policy.title}</span>
                              <Badge variant={STATE_VARIANT[policy.state]}>{STATE_LABELS[policy.state]}</Badge>
                            </div>
                            <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                              v{policy.currentVersion} · Owner: {owner?.name ?? "—"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <span className={clsx("text-xs", daysToReview < 30 ? "text-[var(--warning-fg)] font-medium" : "text-[var(--text-tertiary)]")}>
                            Review {format(new Date(policy.nextReviewAt), "MMM d, yyyy")}
                          </span>
                          <ChevronRight size={14} className="text-[var(--text-tertiary)]" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
