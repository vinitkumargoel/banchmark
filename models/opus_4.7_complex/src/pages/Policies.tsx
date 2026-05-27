// file: src/pages/Policies.tsx
import { useMemo } from "react";
import { ScrollText } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FilterBar, EmptyState, Avatar } from "@/components/ui";
import { StatusBadge } from "@/components/grc/StatusBadge";
import { PolicyDrawer } from "@/components/grc/PolicyDrawer";
import { useEntitiesStore } from "@/stores/entitiesStore";
import { usePeopleMap } from "@/hooks/usePeopleMap";
import { useUrlState } from "@/hooks/useUrlState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useEntityDrawer } from "@/hooks/useEntityDrawer";
import { policyStateMeta } from "@/lib/governance";
import { formatDate } from "@/lib/format";
import type { Policy } from "@/types/policies";

export default function Policies() {
  const policies = useEntitiesStore((s) => s.policies);
  const peopleMap = usePeopleMap();
  const drawer = useEntityDrawer();
  const [state, patch] = useUrlState({ q: "" });
  const q = useDebouncedValue(state.q, 150).toLowerCase();

  const grouped = useMemo(() => {
    const map = new Map<string, Policy[]>();
    for (const p of policies) {
      if (q && !p.name.toLowerCase().includes(q)) continue;
      (map.get(p.category) ?? map.set(p.category, []).get(p.category)!).push(p);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [policies, q]);

  return (
    <div>
      <PageHeader title="Policies" description={`${policies.length} policies with version history and approvals`}>
        <div className="pb-3"><FilterBar search={state.q} onSearch={(v) => patch({ q: v })} searchPlaceholder="Search policies…" active={state.q !== ""} onClear={() => patch({ q: "" })} /></div>
      </PageHeader>

      <div className="space-y-6 p-4 sm:p-6">
        {grouped.length === 0 && <EmptyState icon={ScrollText} title="No policies found" description="No policies match your search." />}
        {grouped.map(([category, list]) => (
          <div key={category}>
            <p className="overline mb-2 text-tertiary">{category}</p>
            <div className="overflow-hidden rounded-card border border-subtle">
              {list.map((p, i) => (
                <button key={p.id} type="button" onClick={() => drawer.open("policy", p.id)} className={`flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-surface-2 ${i > 0 ? "border-t border-subtle" : ""}`}>
                  <ScrollText className="size-4 shrink-0 text-tertiary" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-primary">{p.name}</span>
                    <span className="block text-[11px] text-tertiary">{p.versions.length} versions · next review {formatDate(p.nextReview)}</span>
                  </span>
                  <StatusBadge meta={policyStateMeta(p.state)} />
                  <Avatar name={peopleMap.get(p.ownerId)?.name ?? "?"} size="xs" decorative />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {drawer.drawer?.type === "policy" && <PolicyDrawer policyId={drawer.drawer.id} onClose={drawer.close} />}
    </div>
  );
}
