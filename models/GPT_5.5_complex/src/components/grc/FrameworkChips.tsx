import type { ControlMapping } from "../../types/domain";
import { Badge } from "../ui";
import { frameworkLabels } from "./frameworkLabels";

export function FrameworkChips({ mappings, limit = 3 }: { mappings: ControlMapping[]; limit?: number }) {
  const keys = [...new Set(mappings.map((mapping) => mapping.frameworkKey))].slice(0, limit);
  return <span className="flex flex-wrap gap-1">{keys.map((key) => <Badge key={key}>{frameworkLabels[key]}</Badge>)}</span>;
}
