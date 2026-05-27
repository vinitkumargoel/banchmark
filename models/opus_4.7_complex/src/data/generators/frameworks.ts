// file: src/data/generators/frameworks.ts
import type { Framework } from "@/types/frameworks";
import type { FrameworkKey } from "@/types/enums";
import { isoDaysAgo, isoOffsetDays, type Rng } from "../seed";

export interface SectionDef {
  id: string;
  code: string;
  name: string;
  /** Requirement ids in this section, e.g. ["CC6.1", "CC6.2", …]. */
  reqs: string[];
}
export interface FrameworkDef {
  key: FrameworkKey;
  name: string;
  shortName: string;
  version: string;
  versions: string[];
  description: string;
  ownerId: string;
  sections: SectionDef[];
}

const seq = (fmt: (i: number) => string, n: number): string[] =>
  Array.from({ length: n }, (_, i) => fmt(i + 1));

const soc2: SectionDef[] = [
  { id: "CC1", code: "CC1", name: "Control Environment", reqs: seq((i) => `CC1.${i}`, 5) },
  { id: "CC2", code: "CC2", name: "Communication & Information", reqs: seq((i) => `CC2.${i}`, 3) },
  { id: "CC3", code: "CC3", name: "Risk Assessment", reqs: seq((i) => `CC3.${i}`, 4) },
  { id: "CC4", code: "CC4", name: "Monitoring Activities", reqs: seq((i) => `CC4.${i}`, 2) },
  { id: "CC5", code: "CC5", name: "Control Activities", reqs: seq((i) => `CC5.${i}`, 3) },
  { id: "CC6", code: "CC6", name: "Logical & Physical Access", reqs: seq((i) => `CC6.${i}`, 8) },
  { id: "CC7", code: "CC7", name: "System Operations", reqs: seq((i) => `CC7.${i}`, 5) },
  { id: "CC8", code: "CC8", name: "Change Management", reqs: seq((i) => `CC8.${i}`, 1) },
  { id: "CC9", code: "CC9", name: "Risk Mitigation", reqs: seq((i) => `CC9.${i}`, 2) },
];

const iso: SectionDef[] = [
  { id: "A.5", code: "A.5", name: "Information security policies", reqs: seq((i) => `A.5.${i}`, 2) },
  { id: "A.6", code: "A.6", name: "Organization of infosec", reqs: seq((i) => `A.6.${i}`, 3) },
  { id: "A.7", code: "A.7", name: "Human resource security", reqs: seq((i) => `A.7.${i}`, 3) },
  { id: "A.8", code: "A.8", name: "Asset management", reqs: seq((i) => `A.8.${i}`, 4) },
  { id: "A.9", code: "A.9", name: "Access control", reqs: seq((i) => `A.9.${i}`, 5) },
  { id: "A.10", code: "A.10", name: "Cryptography", reqs: seq((i) => `A.10.${i}`, 2) },
  { id: "A.11", code: "A.11", name: "Physical & environmental", reqs: seq((i) => `A.11.${i}`, 4) },
  { id: "A.12", code: "A.12", name: "Operations security", reqs: seq((i) => `A.12.${i}`, 5) },
  { id: "A.13", code: "A.13", name: "Communications security", reqs: seq((i) => `A.13.${i}`, 2) },
  { id: "A.14", code: "A.14", name: "Acquisition & development", reqs: seq((i) => `A.14.${i}`, 3) },
  { id: "A.15", code: "A.15", name: "Supplier relationships", reqs: seq((i) => `A.15.${i}`, 2) },
  { id: "A.16", code: "A.16", name: "Incident management", reqs: seq((i) => `A.16.${i}`, 3) },
  { id: "A.17", code: "A.17", name: "Business continuity", reqs: seq((i) => `A.17.${i}`, 2) },
  { id: "A.18", code: "A.18", name: "Compliance", reqs: seq((i) => `A.18.${i}`, 3) },
];

const hipaa: SectionDef[] = [
  { id: "hp-admin", code: "§164.308", name: "Administrative Safeguards", reqs: seq((i) => `§164.308(a)(${i})`, 8) },
  { id: "hp-phys", code: "§164.310", name: "Physical Safeguards", reqs: seq((i) => `§164.310(a)(${i})`, 4) },
  { id: "hp-tech", code: "§164.312", name: "Technical Safeguards", reqs: seq((i) => `§164.312(a)(${i})`, 5) },
  { id: "hp-org", code: "§164.314", name: "Organizational Requirements", reqs: seq((i) => `§164.314(a)(${i})`, 2) },
];

const gdpr: SectionDef[] = [
  { id: "g-principles", code: "Ch.II", name: "Principles & lawfulness", reqs: ["Art.5", "Art.6", "Art.7"] },
  { id: "g-rights", code: "Ch.III", name: "Data subject rights", reqs: ["Art.15", "Art.16", "Art.17"] },
  { id: "g-accountability", code: "Ch.IV", name: "Accountability & governance", reqs: ["Art.24", "Art.28", "Art.30"] },
  { id: "g-security", code: "Art.32", name: "Security of processing", reqs: ["Art.32"] },
  { id: "g-breach", code: "Art.33", name: "Breach notification & DPIA", reqs: ["Art.33", "Art.34", "Art.35"] },
  { id: "g-transfers", code: "Ch.V", name: "International transfers", reqs: ["Art.44", "Art.46"] },
];

const pci: SectionDef[] = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1;
  const names = [
    "Network security controls", "Secure configurations", "Protect stored data",
    "Encrypt transmission", "Anti-malware", "Secure systems & software",
    "Restrict access by need-to-know", "Identify & authenticate access",
    "Restrict physical access", "Log & monitor access", "Test security regularly",
    "Information security policy",
  ];
  return { id: `pci-${n}`, code: `Req ${n}`, name: names[i] ?? `Requirement ${n}`, reqs: seq((j) => `${n}.${j}`, 5) };
});

export const FRAMEWORK_DEFS: FrameworkDef[] = [
  { key: "soc2", name: "SOC 2 Type II", shortName: "SOC 2", version: "2017 TSC", versions: ["2017 TSC", "2022 TSC"], description: "AICPA Trust Services Criteria across security, availability, confidentiality and privacy.", ownerId: "p-01", sections: soc2 },
  { key: "iso27001", name: "ISO/IEC 27001", shortName: "ISO 27001", version: "2022", versions: ["2013", "2022"], description: "Annex A controls for an information security management system (ISMS).", ownerId: "p-04", sections: iso },
  { key: "hipaa", name: "HIPAA Security Rule", shortName: "HIPAA", version: "2024", versions: ["2013", "2024"], description: "Administrative, physical and technical safeguards for protected health information.", ownerId: "p-11", sections: hipaa },
  { key: "gdpr", name: "GDPR", shortName: "GDPR", version: "2018", versions: ["2018"], description: "EU data protection obligations for processing personal data.", ownerId: "p-11", sections: gdpr },
  { key: "pci_dss", name: "PCI DSS", shortName: "PCI-DSS", version: "v4.0", versions: ["v3.2.1", "v4.0"], description: "Payment Card Industry Data Security Standard for cardholder data environments.", ownerId: "p-06", sections: pci },
];

export function genFrameworks(rng: Rng): Framework[] {
  return FRAMEWORK_DEFS.map((d, i) => ({
    key: d.key,
    name: d.name,
    shortName: d.shortName,
    version: d.version,
    versions: d.versions,
    description: d.description,
    ownerId: d.ownerId,
    lastAssessment: isoDaysAgo(60 + i * 18, rng),
    nextAudit: isoOffsetDays(40 + i * 22, rng),
    sections: d.sections.map((s) => ({ id: s.id, code: s.code, name: s.name, controlIds: [] })),
  }));
}
