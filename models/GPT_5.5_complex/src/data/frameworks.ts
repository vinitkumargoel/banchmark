import type { Framework, FrameworkKey, FrameworkSection } from "../types/domain";
import { baseEntity, iso } from "./helpers";

const soc2 = ["CC1 Control Environment", "CC2 Communication", "CC3 Risk Assessment", "CC4 Monitoring", "CC5 Control Activities", "CC6 Logical Access", "CC7 System Operations", "CC8 Change Management", "CC9 Risk Mitigation"];
const isoSections = ["A.5 Organizational", "A.6 People", "A.7 Physical", "A.8 Technology", "A.9 Access", "A.10 Cryptography", "A.11 Operations", "A.12 Communications", "A.13 Supplier", "A.14 Development", "A.15 Incidents", "A.16 Continuity", "A.17 Compliance", "A.18 Privacy"];
const hipaa = ["Administrative Safeguards", "Physical Safeguards", "Technical Safeguards"];
const gdpr = ["Governance", "Data subject rights", "Processor management", "Security of processing"];
const pci = ["Network security", "Account data", "Vulnerability program", "Access controls", "Monitoring", "Security policy"];

function sections(prefix: string, values: readonly string[]): FrameworkSection[] {
  return values.map((name, index) => ({
    id: `${prefix}-${index + 1}`,
    name,
    description: `${name} evidence, ownership, operating cadence, and test coverage.`,
  }));
}

const specs: Array<[FrameworkKey, string, string, string[], string]> = [
  ["soc2", "SOC 2 Type II", "2026 Trust Services Criteria", soc2, "PER-003"],
  ["iso27001", "ISO 27001", "2022 Annex A", isoSections, "PER-002"],
  ["hipaa", "HIPAA Security Rule", "2026 safeguards", hipaa, "PER-008"],
  ["gdpr", "GDPR", "EU 2016/679", gdpr, "PER-005"],
  ["pci_dss", "PCI-DSS", "4.0.1", pci, "PER-011"],
];

export const frameworksData: Framework[] = specs.map(([key, name, version, names, ownerId], index) => ({
  ...baseEntity(`FRM-${key}`, ownerId, -220 + index),
  key,
  name,
  version,
  ownerId,
  lastAssessment: iso(-18 - index * 4),
  nextAudit: iso(34 + index * 18),
  sections: sections(key.toUpperCase(), names),
}));

export function getFramework(key: FrameworkKey): Framework {
  const found = frameworksData.find((framework) => framework.key === key);
  if (!found) {
    throw new Error(`Missing framework ${key}`);
  }
  return found;
}

export function getSection(key: FrameworkKey, index: number): FrameworkSection {
  const section = getFramework(key).sections[index % getFramework(key).sections.length];
  if (!section) {
    throw new Error(`Missing section ${key}`);
  }
  return section;
}

export function requirementId(key: FrameworkKey, index: number): string {
  if (key === "soc2") return `CC${(index % 9) + 1}.${(index % 8) + 1}`;
  if (key === "iso27001") return `A.${(index % 14) + 5}.${(index % 7) + 1}`;
  if (key === "hipaa") return `164.${300 + (index % 20)}`;
  if (key === "gdpr") return `Art. ${5 + (index % 40)}`;
  return `PCI ${1 + (index % 12)}.${1 + (index % 6)}`;
}
