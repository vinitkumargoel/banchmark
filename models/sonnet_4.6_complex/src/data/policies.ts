import type { Policy, PolicyState } from "../types";

function policy(
  id: string, title: string, category: string, state: PolicyState,
  ownerId: string, approverIds: string[], nextReviewAt: string,
  linkedControlIds: string[], versions: Array<{ version: string; content: string; publishedAt: string; publishedById: string; changeNote: string }>,
): Policy {
  return {
    id, title, category, state, ownerId, approverIds, nextReviewAt,
    linkedControlIds, versions,
    currentVersion: versions[versions.length - 1]?.version ?? "1.0",
    activity: [],
    createdAt: versions[0]?.publishedAt ?? "2024-01-01T09:00:00Z",
    updatedAt: versions[versions.length - 1]?.publishedAt ?? "2024-01-01T09:00:00Z",
    createdBy: ownerId,
  };
}

export const POLICIES: Policy[] = [
  policy("POL-001", "Information Security Policy", "Security", "published", "P-001", ["P-013", "P-006"], "2025-07-01",
    ["CTL-04026", "CTL-04028", "CTL-04069"],
    [
      { version: "1.0", content: "Initial information security policy establishing the security governance framework, roles, responsibilities, and high-level requirements for protecting information assets.", publishedAt: "2022-07-01T09:00:00Z", publishedById: "P-001", changeNote: "Initial publication" },
      { version: "2.0", content: "Major revision to align with ISO 27001:2022 requirements. Added sections on cloud security, remote work, and supply chain security. Updated roles to reflect current organizational structure.", publishedAt: "2023-07-15T09:00:00Z", publishedById: "P-001", changeNote: "Align with ISO 27001:2022, add cloud and remote work sections" },
      { version: "2.1", content: "Minor update to reflect new CISO role and updated board reporting structure. Clarified scope to include all subsidiaries.", publishedAt: "2024-07-01T09:00:00Z", publishedById: "P-001", changeNote: "Update governance structure and scope" },
    ]
  ),
  policy("POL-002", "Acceptable Use Policy", "Security", "published", "P-006", ["P-001", "P-013"], "2025-08-01",
    ["CTL-04054", "CTL-04049"],
    [
      { version: "1.0", content: "Acceptable use policy defining permitted and prohibited uses of organizational IT resources including computers, network, internet, and mobile devices.", publishedAt: "2022-08-15T09:00:00Z", publishedById: "P-006", changeNote: "Initial publication" },
      { version: "1.1", content: "Added section on social media use and remote work from public Wi-Fi. Updated BYOD provisions.", publishedAt: "2023-03-01T09:00:00Z", publishedById: "P-006", changeNote: "Add social media and remote work provisions" },
      { version: "2.0", content: "Full revision including AI tool usage guidelines, updated BYOD section, and clearer prohibition on unauthorized cloud storage. Added consequences for violations.", publishedAt: "2024-08-01T09:00:00Z", publishedById: "P-006", changeNote: "Add AI usage guidelines, full revision" },
    ]
  ),
  policy("POL-003", "Access Control Policy", "Security", "published", "P-005", ["P-001", "P-004"], "2025-03-15",
    ["CTL-04002", "CTL-04003", "CTL-04056", "CTL-04030"],
    [
      { version: "1.0", content: "Access control policy establishing requirements for user provisioning, authentication, authorization, and access reviews.", publishedAt: "2022-09-01T09:00:00Z", publishedById: "P-005", changeNote: "Initial publication" },
      { version: "2.0", content: "Added MFA requirements, privileged access management section, and JIT access provisions. Updated access review frequency to quarterly.", publishedAt: "2023-09-01T09:00:00Z", publishedById: "P-005", changeNote: "Add MFA requirements and PAM section" },
      { version: "2.1", content: "Updated offboarding timeline from 48 hours to 24 hours. Added provisions for contractor access controls.", publishedAt: "2024-03-15T09:00:00Z", publishedById: "P-005", changeNote: "Tighten offboarding timelines and contractor controls" },
    ]
  ),
  policy("POL-004", "Incident Response Policy", "Security", "published", "P-001", ["P-013", "P-004"], "2025-07-15",
    ["CTL-04006", "CTL-04037", "CTL-04017"],
    [
      { version: "1.0", content: "Incident response policy defining classification criteria, escalation procedures, and team responsibilities.", publishedAt: "2022-10-01T09:00:00Z", publishedById: "P-001", changeNote: "Initial publication" },
      { version: "2.0", content: "Revised severity classification to four-tier system. Added communication templates and regulatory notification requirements.", publishedAt: "2023-08-01T09:00:00Z", publishedById: "P-001", changeNote: "Revise severity model, add notification requirements" },
      { version: "2.1", content: "Added GDPR 72-hour breach notification requirement and customer notification procedures.", publishedAt: "2024-07-15T09:00:00Z", publishedById: "P-001", changeNote: "Add GDPR breach notification procedures" },
    ]
  ),
  policy("POL-005", "Vendor Management Policy", "Risk", "published", "P-002", ["P-001", "P-006"], "2025-03-01",
    ["CTL-04011", "CTL-04047"],
    [
      { version: "1.0", content: "Vendor management policy establishing security assessment requirements, tiering criteria, and ongoing monitoring obligations.", publishedAt: "2023-01-15T09:00:00Z", publishedById: "P-002", changeNote: "Initial publication" },
      { version: "1.1", content: "Added sub-processor requirements for GDPR compliance. Clarified contract security exhibit requirements.", publishedAt: "2023-07-01T09:00:00Z", publishedById: "P-002", changeNote: "Add GDPR sub-processor requirements" },
      { version: "2.0", content: "Full revision adding supply chain security provisions, software bill of materials requirements, and enhanced exit clauses.", publishedAt: "2024-03-01T09:00:00Z", publishedById: "P-002", changeNote: "Add supply chain security and SBOM requirements" },
    ]
  ),
  policy("POL-006", "Data Retention and Disposal Policy", "Data Protection", "published", "P-008", ["P-006", "P-001"], "2025-06-30",
    ["CTL-04031", "CTL-04038"],
    [
      { version: "1.0", content: "Data retention policy defining retention periods for different data categories and secure disposal requirements.", publishedAt: "2023-03-01T09:00:00Z", publishedById: "P-008", changeNote: "Initial publication" },
      { version: "1.1", content: "Updated retention periods based on legal review. Added automated deletion requirements and certificate of destruction process.", publishedAt: "2024-06-30T09:00:00Z", publishedById: "P-008", changeNote: "Update retention periods, add automation requirements" },
    ]
  ),
  policy("POL-007", "BYOD Policy", "Security", "published", "P-005", ["P-001", "P-006"], "2025-09-15",
    ["CTL-04049"],
    [
      { version: "1.0", content: "BYOD policy establishing requirements for personal devices accessing corporate resources including MDM enrollment, encryption, and acceptable use.", publishedAt: "2023-09-15T09:00:00Z", publishedById: "P-005", changeNote: "Initial publication" },
      { version: "1.1", content: "Added provisions for corporate data containerization on personal devices. Updated offboarding remote wipe procedures.", publishedAt: "2024-03-15T09:00:00Z", publishedById: "P-005", changeNote: "Add containerization requirements" },
    ]
  ),
  policy("POL-008", "Encryption Policy", "Security", "published", "P-001", ["P-013", "P-003"], "2025-01-05",
    ["CTL-04007", "CTL-04008", "CTL-04043", "CTL-04067"],
    [
      { version: "1.0", content: "Encryption policy defining minimum standards for data encryption at rest, in transit, and for endpoint devices.", publishedAt: "2022-11-01T09:00:00Z", publishedById: "P-001", changeNote: "Initial publication" },
      { version: "2.0", content: "Updated minimum standards to require AES-256 at rest and TLS 1.2+ in transit. Added key management requirements.", publishedAt: "2024-01-05T09:00:00Z", publishedById: "P-001", changeNote: "Update minimum standards, add key management" },
    ]
  ),
  policy("POL-009", "Vulnerability Management Policy", "Security", "published", "P-009", ["P-001", "P-004"], "2025-01-20",
    ["CTL-04004", "CTL-04051"],
    [
      { version: "1.0", content: "Vulnerability management policy defining scanning requirements, severity classifications, and remediation SLAs.", publishedAt: "2023-01-20T09:00:00Z", publishedById: "P-009", changeNote: "Initial publication" },
      { version: "1.1", content: "Reduced critical finding SLA from 72 hours to 24 hours. Added container and dependency scanning requirements.", publishedAt: "2024-01-20T09:00:00Z", publishedById: "P-009", changeNote: "Tighten critical SLA, add container scanning" },
    ]
  ),
  policy("POL-010", "Privacy Policy", "Data Protection", "published", "P-008", ["P-006", "P-001"], "2025-08-15",
    ["CTL-04015", "CTL-04061", "CTL-04078"],
    [
      { version: "1.0", content: "External privacy policy published on website meeting GDPR Article 13 disclosure requirements.", publishedAt: "2022-06-01T09:00:00Z", publishedById: "P-008", changeNote: "Initial publication for GDPR compliance" },
      { version: "2.0", content: "Major update to include CCPA rights, updated data processor list, and new product features.", publishedAt: "2023-06-15T09:00:00Z", publishedById: "P-008", changeNote: "Add CCPA rights, update processor list" },
      { version: "3.0", content: "Comprehensive revision including AI data processing disclosures, updated retention periods, and enhanced data subject rights section.", publishedAt: "2024-08-15T09:00:00Z", publishedById: "P-008", changeNote: "Add AI disclosures, full refresh" },
    ]
  ),
  policy("POL-011", "Password and Authentication Policy", "Security", "published", "P-005", ["P-001"], "2025-03-15",
    ["CTL-04013", "CTL-04001"],
    [
      { version: "1.0", content: "Password policy defining complexity, length, and rotation requirements for all system accounts.", publishedAt: "2022-09-15T09:00:00Z", publishedById: "P-005", changeNote: "Initial publication" },
      { version: "2.0", content: "Updated to require MFA for all accounts. Added passphrase option, removed forced rotation (replaced by breach detection). Aligned with NIST SP 800-63B.", publishedAt: "2024-03-15T09:00:00Z", publishedById: "P-005", changeNote: "Align with NIST 800-63B, add MFA requirement" },
    ]
  ),
  policy("POL-012", "Change Management Policy", "Operations", "published", "P-004", ["P-013", "P-001"], "2025-01-10",
    ["CTL-04009"],
    [
      { version: "1.0", content: "Change management policy defining change categories, approval workflows, and testing requirements for production changes.", publishedAt: "2022-10-15T09:00:00Z", publishedById: "P-004", changeNote: "Initial publication" },
      { version: "2.0", content: "Added emergency change procedures, GitOps workflow integration, and CAB charter. Reduced approval requirements for standard changes.", publishedAt: "2024-01-10T09:00:00Z", publishedById: "P-004", changeNote: "Add emergency procedures and GitOps integration" },
    ]
  ),
  policy("POL-013", "Security Awareness Training Policy", "Security", "published", "P-002", ["P-001", "P-013"], "2025-08-01",
    ["CTL-04005", "CTL-04046", "CTL-04120"],
    [
      { version: "1.0", content: "Security awareness training policy defining training requirements, frequency, and completion obligations for all staff.", publishedAt: "2023-02-01T09:00:00Z", publishedById: "P-002", changeNote: "Initial publication" },
      { version: "1.1", content: "Added role-specific training tracks for developers and IT administrators. Increased phishing simulation frequency to quarterly.", publishedAt: "2024-08-01T09:00:00Z", publishedById: "P-002", changeNote: "Add role-specific tracks, increase simulation frequency" },
    ]
  ),
  policy("POL-014", "Data Classification Policy", "Data Protection", "in_review", "P-008", ["P-001", "P-006"], "2025-01-15",
    ["CTL-04029"],
    [
      { version: "1.0", content: "Data classification policy defining classification tiers (Public, Internal, Confidential, Restricted) and handling requirements for each tier.", publishedAt: "2023-05-01T09:00:00Z", publishedById: "P-008", changeNote: "Initial publication" },
      { version: "1.1", content: "Draft revision adding automated classification requirements and expanded examples for each tier. Under review by Legal.", publishedAt: "2024-11-01T09:00:00Z", publishedById: "P-008", changeNote: "Add automated classification requirements (DRAFT)" },
    ]
  ),
  policy("POL-015", "Business Continuity Policy", "Operations", "published", "P-001", ["P-013"], "2025-06-01",
    ["CTL-04010", "CTL-04099"],
    [
      { version: "1.0", content: "Business continuity policy establishing requirements for BCP development, testing, and maintenance.", publishedAt: "2022-12-01T09:00:00Z", publishedById: "P-001", changeNote: "Initial publication" },
      { version: "2.0", content: "Updated to include cloud-first recovery strategies, increased testing frequency to annual, and added vendor dependency mapping.", publishedAt: "2024-06-01T09:00:00Z", publishedById: "P-001", changeNote: "Update for cloud-first, increase test frequency" },
    ]
  ),
  policy("POL-016", "Risk Management Policy", "Risk", "published", "P-001", ["P-013", "P-006"], "2025-05-01",
    ["CTL-04027"],
    [
      { version: "1.0", content: "Risk management policy establishing the risk assessment methodology, risk appetite, and treatment approach.", publishedAt: "2023-05-01T09:00:00Z", publishedById: "P-001", changeNote: "Initial publication" },
      { version: "1.1", content: "Updated risk scoring matrix and added quantitative risk assessment option. Aligned treatment options with ISO 27005.", publishedAt: "2024-05-01T09:00:00Z", publishedById: "P-001", changeNote: "Update scoring matrix, add quantitative option" },
    ]
  ),
  policy("POL-017", "AI and Machine Learning Usage Policy", "Technology", "draft", "P-006", ["P-001", "P-013"], "2026-01-01",
    [],
    [
      { version: "0.1", content: "Draft policy governing the use of AI tools including generative AI, automated decision-making, and machine learning systems. Covers data input restrictions, output review requirements, and prohibited use cases.", publishedAt: "2024-10-01T09:00:00Z", publishedById: "P-006", changeNote: "Initial draft for review" },
    ]
  ),
  policy("POL-018", "Software Development Lifecycle Security Policy", "Security", "published", "P-004", ["P-001", "P-013"], "2025-06-01",
    ["CTL-04021", "CTL-04058", "CTL-04115", "CTL-04116"],
    [
      { version: "1.0", content: "SDLC security policy requiring security requirements, threat modeling, code review, and security testing at each phase of software development.", publishedAt: "2023-06-01T09:00:00Z", publishedById: "P-004", changeNote: "Initial publication" },
      { version: "2.0", content: "Updated to include supply chain security requirements, SBOM generation, and container security. Added AI-assisted code review provisions.", publishedAt: "2024-06-01T09:00:00Z", publishedById: "P-004", changeNote: "Add supply chain and container security" },
    ]
  ),
];
