import { Badge, StatusDot } from "@/components/ui";

export function SeverityBadge({ severity }: { severity: "sev1" | "sev2" | "sev3" | "sev4" | "low" | "medium" | "high" | "critical" }): JSX.Element {
  const tone = severity === "critical" || severity === "sev1" || severity === "sev2" ? "danger" : severity === "sev3" || severity === "high" ? "warning" : severity === "medium" ? "info" : "success";
  return <Badge tone={tone}><StatusDot tone={tone} />{severity}</Badge>;
}
