// file: src/lib/frameworkMeta.ts
import type { FrameworkKey } from "@/types/enums";

export const FRAMEWORK_LABEL: Record<FrameworkKey, { short: string; name: string }> = {
  soc2: { short: "SOC 2", name: "SOC 2 Type II" },
  iso27001: { short: "ISO 27001", name: "ISO/IEC 27001" },
  hipaa: { short: "HIPAA", name: "HIPAA Security Rule" },
  gdpr: { short: "GDPR", name: "GDPR" },
  pci_dss: { short: "PCI-DSS", name: "PCI DSS" },
};

export const FRAMEWORK_KEYS: FrameworkKey[] = ["soc2", "iso27001", "hipaa", "gdpr", "pci_dss"];
