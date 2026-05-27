import type { Policy } from "../types";
import { makeDate } from "./seed";

const policyTitles = [
  "Information Security Policy",
  "Acceptable Use Policy",
  "Access Control Policy",
  "Incident Response Policy",
  "Vendor Management Policy",
  "Data Retention Policy",
  "BYOD Policy",
  "Encryption Policy",
  "Vulnerability Management Policy",
  "Change Management Policy",
  "Business Continuity Policy",
  "Disaster Recovery Policy",
  "Data Classification Policy",
  "Secure Development Policy",
  "Privacy Policy",
  "Password Policy",
  "Logging and Monitoring Policy",
  "Asset Management Policy"
];

const states: Policy["status"][] = ["draft", "in_review", "approved", "published", "retired"];

export const policies: Policy[] = policyTitles.map((title, index) => {
  const id = `POL-${(index + 1).toString().padStart(3, "0")}`;
  const versionCount = 2 + (index % 3);
  return {
    id,
    title,
    category: ["Security", "Privacy", "Operations"][index % 3] as string,
    ownerId: `PER-0${((index % 10) + 1).toString().padStart(2, "0")}`,
    status: states[index % states.length] as Policy["status"],
    versions: Array.from({ length: versionCount }, (_, versionIndex) => ({
      id: `${id}-V${versionIndex + 1}`,
      version: `v${versionIndex + 1}.0`,
      content: `Section 1: Purpose\nSection 2: Scope\nSection 3: Requirements update ${versionIndex + 1}\nSection 4: Enforcement`,
      notes: `Updated for control mapping cycle ${versionIndex + 1}`,
      createdAt: makeDate(-180 + versionIndex * 40 + index)
    })),
    approvers: Array.from({ length: 3 }, (_, approverIndex) => ({
      id: `${id}-APR-${approverIndex + 1}`,
      personId: `PER-0${((index + approverIndex) % 10 + 1).toString().padStart(2, "0")}`,
      status: approverIndex === 0 ? "approved" : approverIndex === 1 ? "pending" : "approved"
    })),
    createdAt: makeDate(-240 + index * 4),
    updatedAt: makeDate(-20 + index),
    createdBy: "PER-001",
    activity: []
  };
});
