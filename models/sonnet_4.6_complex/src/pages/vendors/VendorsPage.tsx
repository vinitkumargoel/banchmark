import { useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Building2, LayoutGrid, Table } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { useEntitiesStore } from "../../stores/entitiesStore";
import { DataTable } from "../../components/ui/DataTable";
import type { Column, SortState } from "../../components/ui/DataTable";
import { FilterBar } from "../../components/ui/FilterBar";
import { Button } from "../../components/ui/Button";
import { IconButton } from "../../components/ui/IconButton";
import { Select } from "../../components/ui/Select";
import { Badge } from "../../components/ui/Badge";
import { Progress } from "../../components/ui/Progress";
import { Pagination } from "../../components/ui/Pagination";
import { EmptyState } from "../../components/ui/EmptyState";
import { Card, CardBody } from "../../components/ui/Card";
import type { Vendor, VendorTier } from "../../types";
import { useUrlState } from "../../hooks/useUrlState";

const PAGE_SIZE = 20;

const TIER_VARIANT: Record<VendorTier, "danger" | "warning" | "info" | "default"> = {
  critical: "danger",
  high: "warning",
  medium: "info",
  low: "default",
};

const TIER_OPTIONS = [
  { value: "", label: "All tiers" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function VendorsPage() {
  const { vendors } = useEntitiesStore();
  const navigate = useNavigate();

  const [urlState, setUrlState] = useUrlState({
    search: "", tier: "", view: "table", sort: "name", dir: "asc", page: "1",
  });

  const sort: SortState = { column: urlState.sort ?? "name", direction: (urlState.dir as "asc" | "desc") ?? "asc" };

  const filtered = useMemo(() => {
    let result = [...vendors];
    const q = (urlState.search ?? "").toLowerCase();
    if (q) result = result.filter((v) => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q));
    if (urlState.tier) result = result.filter((v) => v.tier === urlState.tier);

    result.sort((a, b) => {
      let aVal: string | number = a.name;
      let bVal: string | number = b.name;
      switch (sort.column) {
        case "tier": aVal = a.tier; bVal = b.tier; break;
        case "spend": aVal = a.monthlySpend; bVal = b.monthlySpend; break;
        case "questionnaire": aVal = a.questionnaireCompletionPct; bVal = b.questionnaireCompletionPct; break;
      }
      const cmp = typeof aVal === "number" ? aVal - (bVal as number) : String(aVal).localeCompare(String(bVal));
      return sort.direction === "asc" ? cmp : -cmp;
    });
    return result;
  }, [vendors, urlState, sort.column, sort.direction]);

  const page = parseInt(urlState.page ?? "1") || 1;
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const columns: Column<Vendor>[] = [
    {
      id: "name",
      header: "Vendor",
      sortable: true,
      cell: (row) => (
        <div>
          <Link to={`/app/vendors/${row.id}`} className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--link)]">{row.name}</Link>
          <p className="text-xs text-[var(--text-tertiary)]">{row.category}</p>
        </div>
      ),
    },
    {
      id: "tier",
      header: "Tier",
      sortable: true,
      cell: (row) => <Badge variant={TIER_VARIANT[row.tier]}>{row.tier}</Badge>,
    },
    {
      id: "spend",
      header: "Monthly Spend",
      sortable: true,
      cell: (row) => (
        <span className="text-sm text-[var(--text-secondary)]">
          ${row.monthlySpend.toLocaleString()}
        </span>
      ),
    },
    {
      id: "questionnaire",
      header: "Questionnaire",
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-2 min-w-[100px]">
          <Progress value={row.questionnaireCompletionPct} size="sm" className="flex-1" />
          <span className="text-xs text-[var(--text-tertiary)] shrink-0">{row.questionnaireCompletionPct}%</span>
        </div>
      ),
    },
    {
      id: "contractEnd",
      header: "Contract Expires",
      cell: (row) => (
        <span className={clsx(
          "text-sm",
          new Date(row.contractEnd) < new Date(Date.now() + 90 * 86400000) ? "text-[var(--warning-fg)]" : "text-[var(--text-secondary)]"
        )}>
          {format(new Date(row.contractEnd), "MMM d, yyyy")}
        </span>
      ),
    },
    {
      id: "lastReview",
      header: "Last Reviewed",
      cell: (row) => (
        <span className={clsx("text-sm", !row.lastReviewedAt ? "text-[var(--danger-fg)]" : "text-[var(--text-tertiary)]")}>
          {row.lastReviewedAt ? format(new Date(row.lastReviewedAt), "MMM d, yyyy") : "Not reviewed"}
        </span>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">Vendors</h1>
          <p className="text-sm text-[var(--text-tertiary)]">{filtered.length} vendors</p>
        </div>
        <Button onClick={() => navigate("/app/vendors/new")}>
          <Plus size={14} />
          Add vendor
        </Button>
      </div>

      <div className="px-6 py-3 border-b border-[var(--border-subtle)]">
        <FilterBar
          search={urlState.search ?? ""}
          onSearchChange={(v) => setUrlState({ search: v, page: "1" })}
          placeholder="Search vendors..."
          filters={
            <Select options={TIER_OPTIONS} value={urlState.tier ?? ""} onChange={(e) => setUrlState({ tier: e.target.value, page: "1" })} />
          }
          viewToggle={
            <div className="flex items-center gap-1 border border-[var(--border)] rounded-[6px] p-0.5">
              <IconButton aria-label="Table view" size="sm" active={urlState.view === "table"} onClick={() => setUrlState({ view: "table" })}>
                <Table size={14} />
              </IconButton>
              <IconButton aria-label="Grid view" size="sm" active={urlState.view === "grid"} onClick={() => setUrlState({ view: "grid" })}>
                <LayoutGrid size={14} />
              </IconButton>
            </div>
          }
        />
      </div>

      {urlState.view === "grid" ? (
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((vendor) => (
              <Link key={vendor.id} to={`/app/vendors/${vendor.id}`}>
                <Card className="hover:border-[var(--border-strong)] transition-colors cursor-pointer">
                  <CardBody>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">{vendor.name}</h3>
                        <p className="text-xs text-[var(--text-tertiary)]">{vendor.category}</p>
                      </div>
                      <Badge variant={TIER_VARIANT[vendor.tier]}>{vendor.tier}</Badge>
                    </div>
                    <Progress
                      value={vendor.questionnaireCompletionPct}
                      label={`Questionnaire: ${vendor.questionnaireCompletionPct}%`}
                      size="sm"
                    />
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-auto">
            <DataTable
              columns={columns}
              rows={paged}
              sort={sort}
              onSort={(col, dir) => setUrlState({ sort: col, dir, page: "1" })}
              onRowClick={(row) => navigate(`/app/vendors/${row.id}`)}
              emptyState={<EmptyState icon={Building2} headline="No vendors found" />}
            />
          </div>
          <div className="px-6 py-3 border-t border-[var(--border-subtle)]">
            <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={(p) => setUrlState({ page: String(p) })} />
          </div>
        </>
      )}
    </div>
  );
}
