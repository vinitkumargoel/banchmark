import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { Card, Button } from "../../components/ui";
import { useEntitiesStore } from "../../stores";

export function ReportDetailPage() {
  const { slug = "" } = useParams();
  const controlsMap = useEntitiesStore((state) => state.controls);
  const risksMap = useEntitiesStore((state) => state.risks);
  const evidenceMap = useEntitiesStore((state) => state.evidence);
  const controls = useMemo(() => Object.values(controlsMap), [controlsMap]);
  const risks = useMemo(() => Object.values(risksMap), [risksMap]);
  const evidence = useMemo(() => Object.values(evidenceMap), [evidenceMap]);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between" data-print-hide="true">
        <h1 className="text-2xl font-semibold">{slug.replace(/-/g, " ")}</h1>
        <Button onClick={() => window.print()}>Print</Button>
      </div>
      <Card>
        <h2 className="mb-2 text-base font-semibold">Report summary</h2>
        <p className="text-sm text-[var(--text-secondary)]">Snapshot generated from the current workspace data set.</p>
        <table className="mt-3 w-full text-sm">
          <tbody>
            <tr><td className="py-1">Controls</td><td className="py-1 text-right tabular">{controls.length}</td></tr>
            <tr><td className="py-1">Failing controls</td><td className="py-1 text-right tabular">{controls.filter((item) => item.status === "failing").length}</td></tr>
            <tr><td className="py-1">Open risks</td><td className="py-1 text-right tabular">{risks.filter((item) => item.status !== "closed").length}</td></tr>
            <tr><td className="py-1">Evidence expiring</td><td className="py-1 text-right tabular">{evidence.filter((item) => item.status === "expiring_soon").length}</td></tr>
          </tbody>
        </table>
      </Card>
      <Card>
        <h2 className="mb-2 text-base font-semibold">Detail table</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border-subtle)]">
              <th className="py-2 text-left">Entity</th>
              <th className="py-2 text-left">Status</th>
              <th className="py-2 text-left">Owner</th>
            </tr>
          </thead>
          <tbody>
            {controls.slice(0, 25).map((control) => (
              <tr key={control.id} className="border-b border-[var(--border-subtle)]">
                <td className="py-2">{control.id}</td>
                <td className="py-2">{control.status}</td>
                <td className="py-2">{control.ownerId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
