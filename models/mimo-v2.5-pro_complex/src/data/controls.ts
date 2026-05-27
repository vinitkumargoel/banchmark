import type { Control, ControlStatus, FrameworkKey, Framework } from "../types";

const statuses: ControlStatus[] = ["implemented", "in_progress", "needs_review", "failing", "not_started"];
const statusWeights = [0.55, 0.2, 0.1, 0.08, 0.07];

function pickStatus(seed: number): ControlStatus {
  const r = seed % 100;
  let cumulative = 0;
  for (let i = 0; i < statuses.length; i++) {
    cumulative += statusWeights[i]! * 100;
    if (r < cumulative) return statuses[i]!;
  }
  return "implemented";
}

const ownerIds = ["p01", "p02", "p03", "p04", "p05", "p07", "p08", "p09", "p13", "p14", "p15"];

const controlNames: Record<FrameworkKey, Record<string, string[]>> = {
  soc2: {
    cc1: ["Control environment assessment", "Board oversight of internal controls", "Management philosophy and operating style", "Organizational structure", "Commitment to competence", "Human resource policies", "Assignment of authority and responsibility"],
    cc2: ["Internal communication of control objectives", "External communication with stakeholders", "Information quality assessment", "Information processing controls", "Communication of roles and responsibilities"],
    cc3: ["Risk identification process", "Risk analysis methodology", "Fraud risk assessment", "Change management risk assessment", "Vendor risk assessment", "Business continuity risk assessment"],
    cc4: ["Ongoing monitoring activities", "Deficiency evaluation process", "Internal audit function", "Monitoring of internal controls", "Communication of deficiencies"],
    cc5: ["Control activity selection", "Technology general controls", "Policies and procedures", "Reconciliation processes", "Segregation of duties"],
    cc6: ["Logical access security", "Physical access controls", "User authentication mechanisms", "Access provisioning process", "Access review and recertification", "Privileged access management", "Network security controls"],
    cc7: ["System operations monitoring", "Incident detection and response", "Vulnerability management", "Patch management", "Backup and recovery procedures", "Change detection monitoring"],
    cc8: ["Change management policy", "Change authorization process", "Change testing requirements", "Change deployment procedures", "Emergency change process"],
    cc9: ["Risk mitigation strategy", "Risk treatment plans", "Residual risk assessment", "Risk monitoring and reporting", "Insurance and risk transfer"],
  },
  iso27001: {
    a5: ["Information security policy", "Information security roles", "Segregation of duties", "Management responsibilities", "Contact with authorities", "Threat intelligence"],
    a6: ["Screening of candidates", "Terms of employment", "Information security awareness", "Disciplinary process", "Termination responsibilities", "Remote working security"],
    a7: ["Physical security perimeter", "Physical entry controls", "Securing offices and facilities", "Protecting against external threats", "Working in secure areas", "Equipment siting and protection"],
    a8: ["User endpoint devices", "Privileged access rights", "Source code security", "Secure development environment", "Outsourced development", "Separation of environments"],
    a9: ["Business requirements for access", "User access management", "User registration and de-registration", "User access provisioning", "Review of user access rights", "Removal of access rights"],
    a10: ["Policy on cryptographic controls", "Key management", "Encryption of data at rest", "Encryption of data in transit"],
    a11: ["Documented operating procedures", "Protection from malware", "Backup management", "Logging and monitoring", "Control of operational software", "Technical vulnerability management"],
    a12: ["Network security management", "Security of network services", "Segregation in networks", "Information transfer policies", "Confidentiality agreements"],
    a13: ["Information security requirements", "Secure development lifecycle", "Application security testing", "System acceptance testing", "Outsourced development security"],
    a14: ["Information security in supplier relationships", "Supplier service delivery management", "Managing changes to supplier services", "Supplier security assessments"],
    a15: ["Incident management responsibilities", "Reporting of security events", "Assessment of security events", "Response to incidents", "Learning from incidents", "Collection of evidence"],
    a16: ["Business continuity planning", "Implementing business continuity", "Information processing facility redundancy", "Testing continuity plans"],
    a17: ["Identification of applicable legislation", "Intellectual property protection", "Protection of records", "Privacy and PII protection", "Regulatory compliance"],
    a18: ["Privacy by design", "Data minimization", "Consent management", "Data retention and disposal", "Privacy impact assessments"],
  },
  hipaa: {
    admin: ["Security management process", "Assigned security responsibility", "Workforce security", "Information access management", "Security awareness training", "Security incident procedures", "Contingency plan", "Evaluation", "Business associate contracts"],
    physical: ["Facility access controls", "Workstation use", "Workstation security", "Device and media controls"],
    technical: ["Access control", "Audit controls", "Integrity controls", "Person or entity authentication", "Transmission security"],
  },
  gdpr: {
    principles: ["Lawful basis for processing", "Purpose limitation", "Data minimization", "Accuracy of personal data", "Storage limitation", "Integrity and confidentiality"],
    rights: ["Right to access", "Right to rectification", "Right to erasure", "Right to restrict processing", "Right to data portability", "Right to object"],
    transfers: ["Adequacy decisions", "Standard contractual clauses", "Binding corporate rules", "Transfer impact assessments"],
    accountability: ["Data protection officer", "Data protection impact assessments", "Records of processing activities", "Data breach notification", "Privacy by design and default"],
  },
  pci_dss: {
    req1: ["Network security controls", "Network segmentation", "Firewall configuration standards", "DMZ implementation"],
    req2: ["Secure default configurations", "System hardening standards", "Configuration management", "Secure administration"],
    req3: ["Data retention policies", "Encryption of stored data", "Key management procedures", "Data masking"],
    req4: ["TLS implementation", "Certificate management", "Wireless encryption", "Protocol security"],
    req5: ["Antivirus deployment", "Malware detection", "File integrity monitoring", "Malware awareness"],
    req6: ["Secure SDLC", "Code review processes", "Vulnerability management", "Patch management", "Change control procedures"],
    req7: ["Access control model", "Need-to-know access", "Privileged access management", "Access approval workflow"],
    req8: ["User identification", "Authentication mechanisms", "Multi-factor authentication", "Password policies", "Session management"],
    req9: ["Physical access controls", "Visitor management", "Media handling", "Device security"],
    req10: ["Audit logging", "Log review procedures", "Log retention", "Time synchronization", "Log protection"],
    req11: ["Vulnerability scanning", "Penetration testing", "Intrusion detection", "File integrity monitoring", "Wireless analysis"],
    req12: ["Security policy", "Risk assessment", "Security awareness program", "Third-party security", "Incident response plan"],
  },
};

function generateControls(): Control[] {
  const controls: Control[] = [];
  let id = 1;

  for (const [fwKey, sections] of Object.entries(controlNames)) {
    for (const [sectionId, names] of Object.entries(sections)) {
      for (const name of names) {
        const seed = id * 7 + 13;
        const ownerIdx = seed % ownerIds.length;
        const status = pickStatus(seed);
        const daysSinceCreated = (seed % 365) + 30;
        const createdAt = new Date(Date.now() - daysSinceCreated * 86400000).toISOString();
        const lastReviewed = new Date(Date.now() - (seed % 90) * 86400000).toISOString();
        const nextReview = new Date(Date.now() + ((seed % 180) + 30) * 86400000).toISOString();

        controls.push({
          id: `CTL-${String(id).padStart(5, "0")}`,
          name,
          description: `Control implementation for ${name.toLowerCase()} as required by the ${fwKey.toUpperCase()} framework.`,
          status,
          ownerId: ownerIds[ownerIdx]!,
          implementationGuidance: `Implement ${name.toLowerCase()} by establishing documented procedures, assigning responsibilities, and conducting regular reviews.`,
          testProcedure: `Verify ${name.toLowerCase()} through documentation review, personnel interviews, and technical testing.`,
          frameworkRequirements: [
            { frameworkKey: fwKey as FrameworkKey, sectionId, requirementId: `${sectionId}-${id}` },
          ],
          evidenceIds: [],
          reviewCadence: seed % 3 === 0 ? "quarterly" : seed % 3 === 1 ? "annually" : "monthly",
          lastReviewed,
          nextReview,
          createdAt,
          updatedAt: lastReviewed,
          createdBy: ownerIds[ownerIdx]!,
          activity: [],
        });
        id++;
      }
    }
  }

  return controls;
}

export const controls: Control[] = generateControls();

// Link evidence IDs back to controls after evidence is generated
export function linkEvidenceToControls(controlList: Control[], evidenceList: { id: string; controlIds: string[] }[]): Control[] {
  const controlEvidenceMap = new Map<string, string[]>();
  for (const ev of evidenceList) {
    for (const cId of ev.controlIds) {
      const existing = controlEvidenceMap.get(cId) ?? [];
      existing.push(ev.id);
      controlEvidenceMap.set(cId, existing);
    }
  }
  return controlList.map((c) => ({
    ...c,
    evidenceIds: controlEvidenceMap.get(c.id) ?? [],
  }));
}

// Link framework sections to control IDs
export function linkControlsToFrameworks(
  frameworkList: Framework[],
  controlList: Control[]
): Framework[] {
  const sectionControlMap = new Map<string, string[]>();
  for (const ctrl of controlList) {
    for (const req of ctrl.frameworkRequirements) {
      const key = `${req.frameworkKey}:${req.sectionId}`;
      const existing = sectionControlMap.get(key) ?? [];
      existing.push(ctrl.id);
      sectionControlMap.set(key, existing);
    }
  }
  return frameworkList.map((fw) => ({
    ...fw,
    sections: fw.sections.map((sec) => ({
      ...sec,
      controlIds: sectionControlMap.get(`${fw.key}:${sec.id}`) ?? [],
    })),
  }));
}
