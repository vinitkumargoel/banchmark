import { Badge } from "../ui";

interface SeverityBadgeProps {
  score: number;
}

export function SeverityBadge({ score }: SeverityBadgeProps) {
  if (score >= 20) return <Badge tone="danger">Critical</Badge>;
  if (score >= 14) return <Badge tone="warning">High</Badge>;
  if (score >= 8) return <Badge tone="info">Medium</Badge>;
  return <Badge tone="success">Low</Badge>;
}
