import { buildActivity, buildBase, makeId } from "@/data/shared";
import type { Framework, FrameworkSection, Person } from "@/types/domain";

function section(key: string, title: string, count: number) {
  return {
    key,
    title,
    requirementCodes: Array.from({ length: count }, (_, index) => `${key}.${index + 1}`),
  } satisfies FrameworkSection;
}

export function buildFrameworks(people: Person[]) {
  const definitions = [
    {
      key: "soc2",
      name: "SOC 2",
      version: "2022 TSC",
      ownerId: people[0]!.id,
      sections: [
        section("CC1", "Control Environment", 8),
        section("CC2", "Communication and Information", 7),
        section("CC3", "Risk Assessment", 7),
        section("CC4", "Monitoring Activities", 7),
        section("CC5", "Control Activities", 8),
        section("CC6", "Logical and Physical Access", 9),
        section("CC7", "System Operations", 7),
        section("CC8", "Change Management", 4),
        section("CC9", "Risk Mitigation", 4),
      ],
    },
    {
      key: "iso27001",
      name: "ISO 27001",
      version: "2022",
      ownerId: people[6]!.id,
      sections: Array.from({ length: 14 }, (_, index) =>
        section(`A.${index + 5}`, `Annex A.${index + 5}`, index % 2 === 0 ? 4 : 3),
      ),
    },
    {
      key: "hipaa",
      name: "HIPAA",
      version: "Security Rule",
      ownerId: people[10]!.id,
      sections: [
        section("ADM", "Administrative Safeguards", 18),
        section("PHY", "Physical Safeguards", 8),
        section("TEC", "Technical Safeguards", 10),
      ],
    },
    {
      key: "gdpr",
      name: "GDPR",
      version: "2016/679",
      ownerId: people[10]!.id,
      sections: [
        section("ART5", "Principles", 5),
        section("ART24", "Controller Responsibilities", 6),
        section("ART30", "Records & Accountability", 5),
        section("ART32", "Security of Processing", 8),
      ],
    },
    {
      key: "pci_dss",
      name: "PCI-DSS",
      version: "4.0.1",
      ownerId: people[8]!.id,
      sections: [
        section("PCI1", "Network Security", 5),
        section("PCI3", "Protect Account Data", 5),
        section("PCI6", "Secure Systems", 6),
        section("PCI10", "Log and Monitor", 5),
      ],
    },
  ] as const;

  return definitions.map<Framework>((definition, index) =>
    buildBase(
      {
        id: makeId("frm", index + 1),
        kind: "framework",
        key: definition.key,
        name: definition.name,
        version: definition.version,
        ownerId: definition.ownerId,
        lastAssessment: `2026-0${(index % 4) + 1}-14T12:00:00Z`,
        nextAudit: `2026-0${(index % 4) + 6}-19T12:00:00Z`,
        sections: [...definition.sections],
      },
      people[0]!.id,
      [
        buildActivity(makeId("frm", index + 1), "framework", definition.ownerId, "Assessment refreshed", -25 - index, 200 + index),
      ],
      -220 + index * 8,
    ),
  );
}
