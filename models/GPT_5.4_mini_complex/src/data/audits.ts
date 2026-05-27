import type { Audit, AuditState } from "@/types";
import { dateForIndex, makeId } from "./shared";
import { controlsBuild } from "./controls";
import { people } from "./people";

const states: AuditState[] = ["fieldwork", "fieldwork", "scoping", "remediation", "issued", "closed"];

export function buildAudits(): Record<string, Audit> {
  const controlIds = Object.keys(controlsBuild.controls);
  const peopleIds = Object.keys(people);
  return Object.fromEntries(
    states.map((state, index) => {
      const id = makeId("AUD", index);
      const findings = Array.from({ length: 2 + (index % 3) }, (_, findingIndex) => {
        const controlId = controlIds[(index * 9 + findingIndex * 17) % controlIds.length]!;
        return {
          id: `${id}-f-${findingIndex + 1}`,
          title: `Finding ${findingIndex + 1} for ${state} audit`,
          severity: (["low", "medium", "high", "critical"] as const)[(index + findingIndex) % 4]!,
          controlId,
          response: "Owner response recorded and tracked to closure.",
          remediationDueAt: dateForIndex(30 + index * 4 + findingIndex * 7),
          status: (["open", "responded", "remediated", "closed"] as const)[(index + findingIndex) % 4]!,
        };
      });
      const evidenceRequests = Array.from({ length: 4 + (index % 2) }, (_, requestIndex) => ({
        id: `${id}-req-${requestIndex + 1}`,
        title: `Evidence request ${requestIndex + 1}`,
        status: (["requested", "provided", "accepted", "rejected"] as const)[(index + requestIndex) % 4]!,
        controlId: controlIds[(index * 5 + requestIndex * 11) % controlIds.length]!,
        ownerId: peopleIds[(index + requestIndex) % peopleIds.length]!,
      }));
      const createdAt = dateForIndex(index * 10);
      const event = {
        id: `${id}-evt-1`,
        entityType: "audit",
        entityId: id,
        actorId: peopleIds[index % peopleIds.length]!,
        action: "created audit record",
        createdAt,
      };
      return [
        id,
        {
          id,
          createdAt,
          updatedAt: createdAt,
          createdBy: peopleIds[index % peopleIds.length]!,
          activity: [event],
          name: index === 0 ? "SOC 2 Type II 2026" : index === 1 ? "SOC 2 Type II 2026 Internal Prep" : index === 2 ? "HIPAA 2026" : index === 3 ? "ISO 27001 Surveillance" : index === 4 ? "Vendor Assurance Review" : "SOC 2 Closeout",
          frameworkKey: (["soc2", "soc2", "hipaa", "iso27001", "gdpr", "soc2"] as const)[index]! ,
          state,
          leadAuditor: ["KPMG", "BDO", "Huron", "Grant Thornton", "RSM", "PwC"][index]!,
          ownerId: peopleIds[(index + 2) % peopleIds.length]!,
          scopeWindow: `${dateForIndex(0 + index * 5).slice(0, 10)} to ${dateForIndex(28 + index * 5).slice(0, 10)}`,
          openFindingsCount: findings.filter((finding) => finding.status !== "closed").length,
          evidenceCompletion: 45 + index * 7,
          nextMilestoneAt: dateForIndex(20 + index * 12),
          findings,
          evidenceRequests,
          timeline: [
            event,
            {
              ...event,
              id: `${id}-evt-2`,
              action: "updated scope and evidence list",
              createdAt: dateForIndex(1 + index * 10),
            },
          ],
        },
      ];
    }),
  );
}

export const audits = buildAudits();
