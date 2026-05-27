import { Link } from "react-router-dom";
import { Badge, Card, Progress } from "@/components/ui";
import { PageFrame } from "./_shared/PageFrame";
import { dataset } from "@/data";
import { formatDistanceToNow } from "date-fns";

export function FrameworksPage(): JSX.Element {
  return <PageFrame title="Frameworks"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{Object.values(dataset.frameworks).map((framework) => {
    const controlIds = framework.sections.flatMap((section) => section.controlIds);
    const implemented = controlIds.filter((id) => dataset.controls[id]?.status === "implemented").length;
    return <Link key={framework.id} to={`/app/frameworks/${framework.key}`}><Card className="space-y-3 p-[var(--card-pad)]"><div className="flex items-center justify-between"><div className="text-lg font-semibold">{framework.name}</div><Badge tone="neutral">{framework.version}</Badge></div><div className="text-sm text-[var(--text-secondary)]">{controlIds.length} controls</div><Progress value={(implemented / Math.max(1, controlIds.length)) * 100} /><div className="text-xs text-[var(--text-secondary)]">Last assessment {formatDistanceToNow(new Date(framework.lastAssessmentAt), { addSuffix: true })}</div></Card></Link>;
  })}</div></PageFrame>;
}
