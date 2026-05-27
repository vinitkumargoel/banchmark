import type { Framework } from "../types";
import { id, makeDate } from "./seed";

const frameworkSeeds = [
  {
    key: "soc2",
    name: "SOC 2",
    version: "Type II 2026",
    sections: ["CC1", "CC2", "CC3", "CC4", "CC5", "CC6", "CC7", "CC8", "CC9"]
  },
  {
    key: "iso27001",
    name: "ISO 27001",
    version: "2022",
    sections: ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10", "A.11", "A.12", "A.13", "A.14", "A.15", "A.16", "A.17", "A.18"]
  },
  {
    key: "hipaa",
    name: "HIPAA Security Rule",
    version: "2026",
    sections: ["Administrative", "Physical", "Technical"]
  },
  {
    key: "gdpr",
    name: "GDPR",
    version: "EU 2016/679",
    sections: ["Lawfulness", "Data Rights", "Security", "Transfer", "Breach"]
  },
  {
    key: "pci_dss",
    name: "PCI-DSS",
    version: "4.0",
    sections: ["Network", "Data", "Vulnerability", "Access", "Monitoring", "Policy"]
  }
] as const;

export const frameworks: Framework[] = frameworkSeeds.map((seed, index) => ({
  id: id("FRM", index + 1, 3),
  key: seed.key,
  name: seed.name,
  version: seed.version,
  ownerId: `PER-00${(index % 5) + 1}`,
  createdAt: makeDate(-180 + index),
  updatedAt: makeDate(-20 + index),
  createdBy: "PER-001",
  lastAssessmentDate: makeDate(-40 + index * 2),
  nextAuditDate: makeDate(40 + index * 20),
  sections: seed.sections.map((title, sectionIndex) => ({
    id: id("SEC", (index + 1) * 100 + sectionIndex + 1, 4),
    title,
    requirementCodes: Array.from({ length: 8 }, (_, reqIndex) => `${title}.${reqIndex + 1}`)
  })),
  activity: []
}));
