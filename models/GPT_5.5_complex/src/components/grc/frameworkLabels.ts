import type { FrameworkKey } from "../../types/domain";

export const frameworkLabels: Record<FrameworkKey, string> = {
  soc2: "SOC 2",
  iso27001: "ISO 27001",
  hipaa: "HIPAA",
  gdpr: "GDPR",
  pci_dss: "PCI-DSS",
};

export function frameworkLabel(key: FrameworkKey): string {
  return frameworkLabels[key];
}
