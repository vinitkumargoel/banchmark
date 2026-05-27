import { Badge } from "@/components/ui";
import type { FrameworkKey } from "@/types";

const names: Record<FrameworkKey, string> = {
  soc2: "SOC 2",
  iso27001: "ISO 27001",
  hipaa: "HIPAA",
  gdpr: "GDPR",
  pci_dss: "PCI DSS",
};

export function FrameworkChip({ keyName }: { keyName: FrameworkKey }): JSX.Element {
  return <Badge tone="neutral">{names[keyName]}</Badge>;
}
