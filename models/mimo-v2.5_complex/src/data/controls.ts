import type { Control, ControlStatus } from '../types';

function makeControls(): Control[] {
  const statuses: ControlStatus[] = [
    'implemented', 'implemented', 'implemented', 'implemented', 'implemented',
    'implemented', 'implemented', 'implemented', 'implemented', 'implemented',
    'in_progress', 'in_progress', 'in_progress', 'in_progress', 'in_progress',
    'needs_review', 'needs_review', 'needs_review', 'failing', 'failing',
    'not_started',
  ];

  const ownerIds = ['p1', 'p2', 'p3', 'p4', 'p5', 'p8', 'p9', 'p13'];

  const controlDefs: Array<{
    controlId: string;
    name: string;
    description: string;
    implementationGuidance: string;
    testProcedure: string;
    frameworkKey: string;
    categoryId: string;
    reqId: string;
    reqName: string;
  }> = [
    // SOC 2 CC1
    { controlId: 'CTL-001', name: 'Security Awareness Training', description: 'Annual security awareness training for all employees', implementationGuidance: 'Deploy training platform and assign mandatory training', testProcedure: 'Verify training completion records and completion rates', frameworkKey: 'soc2', categoryId: 'cc1', reqId: 'CC1.1', reqName: 'Commitment to Integrity' },
    { controlId: 'CTL-002', name: 'Code of Conduct', description: 'Written code of conduct addressing ethical business practices', implementationGuidance: 'Publish code of conduct and require annual acknowledgment', testProcedure: 'Verify signed acknowledgments for all employees', frameworkKey: 'soc2', categoryId: 'cc1', reqId: 'CC1.2', reqName: 'Board Oversight' },
    { controlId: 'CTL-003', name: 'Organizational Structure', description: 'Clear organizational structure with defined roles and responsibilities', implementationGuidance: 'Maintain org chart and RACI matrix', testProcedure: 'Review org chart and verify roles are documented', frameworkKey: 'soc2', categoryId: 'cc1', reqId: 'CC1.3', reqName: 'Management Structure' },
    { controlId: 'CTL-004', name: 'Competence Requirements', description: 'Hiring and competency requirements for key positions', implementationGuidance: 'Define competency frameworks per role', testProcedure: 'Verify job descriptions include security requirements', frameworkKey: 'soc2', categoryId: 'cc1', reqId: 'CC1.4', reqName: 'Commitment to Competence' },
    // SOC 2 CC2
    { controlId: 'CTL-005', name: 'Internal Communication Policy', description: 'Policies and procedures for internal security communication', implementationGuidance: 'Establish communication channels and cadence', testProcedure: 'Verify regular security communications', frameworkKey: 'soc2', categoryId: 'cc2', reqId: 'CC2.1', reqName: 'Internal Communication' },
    { controlId: 'CTL-006', name: 'External Communication Policy', description: 'Procedures for communicating with external parties about security', implementationGuidance: 'Define escalation and notification procedures', testProcedure: 'Review incident notification procedures', frameworkKey: 'soc2', categoryId: 'cc2', reqId: 'CC2.2', reqName: 'External Communication' },
    { controlId: 'CTL-007', name: 'Security Policy Framework', description: 'Comprehensive security policy framework with regular reviews', implementationGuidance: 'Maintain policy hierarchy with annual reviews', testProcedure: 'Verify policies exist and are current', frameworkKey: 'soc2', categoryId: 'cc2', reqId: 'CC2.3', reqName: 'System Description' },
    // SOC 2 CC3
    { controlId: 'CTL-008', name: 'Risk Assessment Process', description: 'Annual risk assessment with risk register', implementationGuidance: 'Conduct quarterly risk reviews', testProcedure: 'Verify risk assessment documentation and ratings', frameworkKey: 'soc2', categoryId: 'cc3', reqId: 'CC3.1', reqName: 'Risk Assessment' },
    { controlId: 'CTL-009', name: 'Fraud Risk Assessment', description: 'Assessment of fraud risks including management override', implementationGuidance: 'Include fraud scenarios in risk assessment', testProcedure: 'Verify fraud risk factors are evaluated', frameworkKey: 'soc2', categoryId: 'cc3', reqId: 'CC3.2', reqName: 'Fraud Risk' },
    { controlId: 'CTL-010', name: 'Change Management Risk', description: 'Risk assessment for significant changes to systems', implementationGuidance: 'Include risk review in change management process', testProcedure: 'Verify risk assessments accompany major changes', frameworkKey: 'soc2', categoryId: 'cc3', reqId: 'CC3.3', reqName: 'Change Management Risk' },
    // SOC 2 CC4
    { controlId: 'CTL-011', name: 'Continuous Monitoring Program', description: 'Ongoing monitoring of control effectiveness', implementationGuidance: 'Implement automated monitoring and alerting', testProcedure: 'Verify monitoring tools are active and alerts are reviewed', frameworkKey: 'soc2', categoryId: 'cc4', reqId: 'CC4.1', reqName: 'Ongoing Monitoring' },
    { controlId: 'CTL-012', name: 'Internal Audit Program', description: 'Regular internal audits of security controls', implementationGuidance: 'Schedule quarterly internal audits', testProcedure: 'Verify audit reports and remediation tracking', frameworkKey: 'soc2', categoryId: 'cc4', reqId: 'CC4.2', reqName: 'Internal Audit' },
    // SOC 2 CC5
    { controlId: 'CTL-013', name: 'Access Control Policy', description: 'Policies governing user access to systems and data', implementationGuidance: 'Implement RBAC with least privilege', testProcedure: 'Verify access control policies and enforcement', frameworkKey: 'soc2', categoryId: 'cc5', reqId: 'CC5.1', reqName: 'Control Selection' },
    { controlId: 'CTL-014', name: 'Technology Controls', description: 'General technology controls for system operations', implementationGuidance: 'Implement standard technical controls', testProcedure: 'Verify technical controls are operating effectively', frameworkKey: 'soc2', categoryId: 'cc5', reqId: 'CC5.2', reqName: 'Technology Controls' },
    // SOC 2 CC6
    { controlId: 'CTL-015', name: 'Logical Access Controls', description: 'Authentication and authorization mechanisms', implementationGuidance: 'Implement MFA and role-based access', testProcedure: 'Verify MFA is enforced and RBAC is configured', frameworkKey: 'soc2', categoryId: 'cc6', reqId: 'CC6.1', reqName: 'Logical Access' },
    { controlId: 'CTL-016', name: 'User Provisioning', description: 'Processes for granting and modifying user access', implementationGuidance: 'Implement automated provisioning workflow', testProcedure: 'Verify provisioning requests and approvals', frameworkKey: 'soc2', categoryId: 'cc6', reqId: 'CC6.2', reqName: 'User Registration' },
    { controlId: 'CTL-017', name: 'Access Reviews', description: 'Quarterly access reviews for all systems', implementationGuidance: 'Automate access review campaigns', testProcedure: 'Verify access review completion and remediation', frameworkKey: 'soc2', categoryId: 'cc6', reqId: 'CC6.3', reqName: 'Access Review' },
    { controlId: 'CTL-018', name: 'Physical Security', description: 'Physical access controls for facilities and data centers', implementationGuidance: 'Implement badge access and visitor management', testProcedure: 'Verify physical access logs and visitor records', frameworkKey: 'soc2', categoryId: 'cc6', reqId: 'CC6.4', reqName: 'Physical Access' },
    { controlId: 'CTL-019', name: 'Network Security', description: 'Firewall and network segmentation controls', implementationGuidance: 'Implement network segmentation and firewall rules', testProcedure: 'Verify firewall rules and network architecture', frameworkKey: 'soc2', categoryId: 'cc6', reqId: 'CC6.5', reqName: 'Network Security' },
    // SOC 2 CC7
    { controlId: 'CTL-020', name: 'Vulnerability Management', description: 'Regular vulnerability scanning and remediation', implementationGuidance: 'Deploy automated vulnerability scanner', testProcedure: 'Verify scan reports and remediation timelines', frameworkKey: 'soc2', categoryId: 'cc7', reqId: 'CC7.1', reqName: 'Vulnerability Management' },
    { controlId: 'CTL-021', name: 'Incident Response Plan', description: 'Documented incident response procedures', implementationGuidance: 'Maintain and test IR plan quarterly', testProcedure: 'Verify IR plan is current and tested', frameworkKey: 'soc2', categoryId: 'cc7', reqId: 'CC7.2', reqName: 'Incident Response' },
    { controlId: 'CTL-022', name: 'Change Management', description: 'Formal change management process', implementationGuidance: 'Implement change advisory board', testProcedure: 'Verify change records and approvals', frameworkKey: 'soc2', categoryId: 'cc7', reqId: 'CC7.3', reqName: 'Change Management' },
    { controlId: 'CTL-023', name: 'Data Backup & Recovery', description: 'Regular backups with tested recovery procedures', implementationGuidance: 'Implement automated backup with DR testing', testProcedure: 'Verify backup completion and DR test results', frameworkKey: 'soc2', categoryId: 'cc7', reqId: 'CC7.4', reqName: 'Backup & Recovery' },
    { controlId: 'CTL-024', name: 'Endpoint Protection', description: 'Anti-malware and endpoint detection on all devices', implementationGuidance: 'Deploy EDR solution to all endpoints', testProcedure: 'Verify EDR deployment and alert monitoring', frameworkKey: 'soc2', categoryId: 'cc7', reqId: 'CC7.5', reqName: 'Endpoint Protection' },
    // SOC 2 CC8
    { controlId: 'CTL-025', name: 'SDLC Security', description: 'Security integration in software development lifecycle', implementationGuidance: 'Implement SAST/DAST in CI/CD pipeline', testProcedure: 'Verify security testing in build pipeline', frameworkKey: 'soc2', categoryId: 'cc8', reqId: 'CC8.1', reqName: 'Development Controls' },
    // SOC 2 CC9
    { controlId: 'CTL-026', name: 'Vendor Risk Management', description: 'Assessment and monitoring of third-party vendor risks', implementationGuidance: 'Implement vendor risk assessment program', testProcedure: 'Verify vendor assessments and due diligence', frameworkKey: 'soc2', categoryId: 'cc9', reqId: 'CC9.1', reqName: 'Vendor Management' },
    { controlId: 'CTL-027', name: 'Insurance Coverage', description: 'Cyber liability and business insurance', implementationGuidance: 'Maintain appropriate insurance coverage', testProcedure: 'Verify insurance policies are current', frameworkKey: 'soc2', categoryId: 'cc9', reqId: 'CC9.2', reqName: 'Risk Transfer' },
    // ISO 27001 A.5
    { controlId: 'CTL-028', name: 'ISMS Scope Definition', description: 'Defined scope for information security management system', implementationGuidance: 'Document ISMS scope and boundaries', testProcedure: 'Verify scope document is approved', frameworkKey: 'iso27001', categoryId: 'a5', reqId: 'A.5.1', reqName: 'Policies for Information Security' },
    { controlId: 'CTL-029', name: 'Information Security Roles', description: 'Defined security roles and responsibilities', implementationGuidance: 'Assign security roles per organizational structure', testProcedure: 'Verify roles are assigned and documented', frameworkKey: 'iso27001', categoryId: 'a5', reqId: 'A.5.2', reqName: 'Information Security Roles' },
    { controlId: 'CTL-030', name: 'Segregation of Duties', description: 'Proper segregation of duties for critical functions', implementationGuidance: 'Implement SoD matrix and enforcement', testProcedure: 'Verify SoD conflicts are identified and managed', frameworkKey: 'iso27001', categoryId: 'a5', reqId: 'A.5.3', reqName: 'Segregation of Duties' },
    // ISO 27001 A.6
    { controlId: 'CTL-031', name: 'Screening Process', description: 'Background verification for all personnel', implementationGuidance: 'Implement pre-employment screening', testProcedure: 'Verify screening records for employees', frameworkKey: 'iso27001', categoryId: 'a6', reqId: 'A.6.1', reqName: 'Screening' },
    { controlId: 'CTL-032', name: 'Terms of Employment', description: 'Security responsibilities in employment contracts', implementationGuidance: 'Include security clauses in employment terms', testProcedure: 'Verify employment contracts include security terms', frameworkKey: 'iso27001', categoryId: 'a6', reqId: 'A.6.2', reqName: 'Terms of Employment' },
    // ISO 27001 A.8
    { controlId: 'CTL-033', name: 'Asset Inventory', description: 'Comprehensive inventory of information assets', implementationGuidance: 'Implement automated asset discovery', testProcedure: 'Verify asset inventory is current and complete', frameworkKey: 'iso27001', categoryId: 'a8', reqId: 'A.8.1', reqName: 'Asset Inventory' },
    { controlId: 'CTL-034', name: 'Media Handling', description: 'Procedures for handling removable media', implementationGuidance: 'Implement media sanitization procedures', testProcedure: 'Verify media handling procedures', frameworkKey: 'iso27001', categoryId: 'a8', reqId: 'A.8.2', reqName: 'Media Handling' },
    { controlId: 'CTL-035', name: 'Encryption Controls', description: 'Encryption of data at rest and in transit', implementationGuidance: 'Implement encryption standards', testProcedure: 'Verify encryption configurations', frameworkKey: 'iso27001', categoryId: 'a8', reqId: 'A.8.3', reqName: 'Encryption' },
    { controlId: 'CTL-036', name: 'Secure Development', description: 'Secure software development practices', implementationGuidance: 'Implement secure coding standards', testProcedure: 'Verify secure development practices', frameworkKey: 'iso27001', categoryId: 'a8', reqId: 'A.8.4', reqName: 'Secure Development' },
    // HIPAA
    { controlId: 'CTL-037', name: 'HIPAA Risk Analysis', description: 'Annual HIPAA security risk analysis', implementationGuidance: 'Conduct risk analysis per HIPAA requirements', testProcedure: 'Verify risk analysis documentation', frameworkKey: 'hipaa', categoryId: 'admin', reqId: '164.308(a)(1)', reqName: 'Risk Analysis' },
    { controlId: 'CTL-038', name: 'Workforce Training', description: 'HIPAA security awareness training', implementationGuidance: 'Deploy HIPAA-specific training', testProcedure: 'Verify training completion records', frameworkKey: 'hipaa', categoryId: 'admin', reqId: '164.308(a)(5)', reqName: 'Security Training' },
    { controlId: 'CTL-039', name: 'Contingency Plan', description: 'Data backup, disaster recovery, and emergency mode plans', implementationGuidance: 'Develop and test contingency plans', testProcedure: 'Verify contingency plan testing', frameworkKey: 'hipaa', categoryId: 'admin', reqId: '164.308(a)(7)', reqName: 'Contingency Plan' },
    { controlId: 'CTL-040', name: 'Facility Access Controls', description: 'Physical access controls to PHI locations', implementationGuidance: 'Implement badge access for PHI areas', testProcedure: 'Verify physical access controls', frameworkKey: 'hipaa', categoryId: 'physical', reqId: '164.310(a)(1)', reqName: 'Facility Access' },
    { controlId: 'CTL-041', name: 'Workstation Security', description: 'Security measures for workstations accessing PHI', implementationGuidance: 'Implement workstation security standards', testProcedure: 'Verify workstation security configurations', frameworkKey: 'hipaa', categoryId: 'physical', reqId: '164.310(b)', reqName: 'Workstation Use' },
    { controlId: 'CTL-042', name: 'Access Control', description: 'Technical access controls for ePHI systems', implementationGuidance: 'Implement unique user identification and emergency access', testProcedure: 'Verify access control mechanisms', frameworkKey: 'hipaa', categoryId: 'technical', reqId: '164.312(a)(1)', reqName: 'Access Control' },
    { controlId: 'CTL-043', name: 'Audit Controls', description: 'Hardware, software, and procedural mechanisms for audit', implementationGuidance: 'Implement comprehensive audit logging', testProcedure: 'Verify audit log mechanisms', frameworkKey: 'hipaa', categoryId: 'technical', reqId: '164.312(b)', reqName: 'Audit Controls' },
    { controlId: 'CTL-044', name: 'Integrity Controls', description: 'Mechanisms to protect ePHI from improper alteration', implementationGuidance: 'Implement integrity verification mechanisms', testProcedure: 'Verify integrity controls', frameworkKey: 'hipaa', categoryId: 'technical', reqId: '164.312(c)(1)', reqName: 'Integrity' },
    { controlId: 'CTL-045', name: 'Transmission Security', description: 'Encryption of ePHI during transmission', implementationGuidance: 'Implement TLS for all ePHI transmissions', testProcedure: 'Verify transmission encryption', frameworkKey: 'hipaa', categoryId: 'technical', reqId: '164.312(e)(1)', reqName: 'Transmission Security' },
    // GDPR
    { controlId: 'CTL-046', name: 'Lawful Basis for Processing', description: 'Documentation of lawful basis for all data processing', implementationGuidance: 'Create processing register with lawful bases', testProcedure: 'Verify processing register', frameworkKey: 'gdpr', categoryId: 'principles', reqId: 'Art.6', reqName: 'Lawfulness of Processing' },
    { controlId: 'CTL-047', name: 'Data Minimization', description: 'Collect only necessary personal data', implementationGuidance: 'Review data collection points', testProcedure: 'Verify data minimization practices', frameworkKey: 'gdpr', categoryId: 'principles', reqId: 'Art.5(1)(c)', reqName: 'Data Minimization' },
    { controlId: 'CTL-048', name: 'Subject Access Requests', description: 'Procedures for handling data subject requests', implementationGuidance: 'Implement SAR workflow', testProcedure: 'Verify SAR response procedures', frameworkKey: 'gdpr', categoryId: 'rights', reqId: 'Art.15', reqName: 'Right of Access' },
    { controlId: 'CTL-049', name: 'Right to Erasure', description: 'Procedures for data deletion requests', implementationGuidance: 'Implement deletion workflow', testProcedure: 'Verify deletion procedures', frameworkKey: 'gdpr', categoryId: 'rights', reqId: 'Art.17', reqName: 'Right to Erasure' },
    { controlId: 'CTL-050', name: 'Data Protection Impact Assessment', description: 'DPIA for high-risk processing activities', implementationGuidance: 'Implement DPIA process', testProcedure: 'Verify DPIA completion', frameworkKey: 'gdpr', categoryId: 'controller', reqId: 'Art.35', reqName: 'DPIA' },
    // PCI-DSS
    { controlId: 'CTL-051', name: 'Firewall Configuration', description: 'Firewall rules protecting cardholder data environment', implementationGuidance: 'Implement and review firewall rules', testProcedure: 'Verify firewall configurations', frameworkKey: 'pci_dss', categoryId: 'req1', reqId: 'Req 1', reqName: 'Network Controls' },
    { controlId: 'CTL-052', name: 'Default Credentials', description: 'Change vendor-supplied defaults', implementationGuidance: 'Eliminate default passwords and settings', testProcedure: 'Verify no default credentials', frameworkKey: 'pci_dss', categoryId: 'req2', reqId: 'Req 2', reqName: 'Secure Configurations' },
    { controlId: 'CTL-053', name: 'Cardholder Data Protection', description: 'Protect stored cardholder data', implementationGuidance: 'Implement data protection controls', testProcedure: 'Verify cardholder data protection', frameworkKey: 'pci_dss', categoryId: 'req3', reqId: 'Req 3', reqName: 'Protect Data' },
    { controlId: 'CTL-054', name: 'Encryption in Transit', description: 'Encrypt cardholder data during transmission', implementationGuidance: 'Implement TLS 1.2+ for all transmissions', testProcedure: 'Verify encryption configurations', frameworkKey: 'pci_dss', categoryId: 'req4', reqId: 'Req 4', reqName: 'Encrypt Transmissions' },
    { controlId: 'CTL-055', name: 'Anti-virus Deployment', description: 'Deploy and maintain anti-malware solutions', implementationGuidance: 'Deploy anti-malware on all systems', testProcedure: 'Verify anti-malware deployment', frameworkKey: 'pci_dss', categoryId: 'req5', reqId: 'Req 5', reqName: 'Anti-malware' },
  ];

  let controlIdx = 0;
  const controls: Control[] = [];

  for (const def of controlDefs) {
    const status = statuses[controlIdx % statuses.length]!;
    const ownerId = ownerIds[controlIdx % ownerIds.length]!;
    const daysAgo = Math.floor(Math.random() * 60) + 1;
    const nextReviewDays = Math.floor(Math.random() * 90) + 1;

    controls.push({
      id: `ctrl-${String(controlIdx + 1).padStart(3, '0')}`,
      controlId: def.controlId,
      name: def.name,
      description: def.description,
      implementationGuidance: def.implementationGuidance,
      testProcedure: def.testProcedure,
      status,
      ownerId,
      evidenceCount: Math.floor(Math.random() * 5) + 1,
      lastReviewed: new Date(Date.now() - daysAgo * 86400000).toISOString(),
      nextReview: new Date(Date.now() + nextReviewDays * 86400000).toISOString(),
      reviewCadence: 'quarterly',
      frameworkRequirements: [
        {
          frameworkKey: def.frameworkKey as 'soc2' | 'iso27001' | 'hipaa' | 'gdpr' | 'pci_dss',
          categoryId: def.categoryId,
          controlId: def.controlId,
          requirementId: def.reqId,
          requirementName: def.reqName,
        },
      ],
      activity: [],
      createdAt: new Date(Date.now() - (365 + controlIdx) * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
      createdBy: 'p1',
    });
    controlIdx++;
  }

  // Add more controls to reach 120+
  const additionalNames = [
    'MFA Enforcement', 'Password Policy', 'Session Management', 'API Security',
    'Logging Standards', 'Data Classification', 'Encryption Key Management',
    'Configuration Management', 'Incident Notification', 'Business Continuity',
    'Disaster Recovery Testing', 'Secure Coding Guidelines', 'Dependency Management',
    'Container Security', 'CI/CD Pipeline Security', 'Cloud Security Posture',
    'Identity Federation', 'Privileged Access Management', 'Data Loss Prevention',
    'Security Monitoring', 'Threat Intelligence', 'Penetration Testing',
    'Security Patch Management', 'Remote Access Policy', 'Mobile Device Management',
    'Backup Encryption', 'Database Security', 'Web Application Firewall',
    'DDoS Protection', 'DNS Security', 'Certificate Management',
    'SOC Monitoring', 'SIEM Configuration', 'Log Retention',
    'Anomaly Detection', 'User Behavior Analytics', 'Zero Trust Architecture',
    'Service Mesh Security', 'Secrets Management', 'Supply Chain Security',
    'Open Source Scanning', 'Container Image Scanning', 'Runtime Protection',
    'Network Monitoring', 'Traffic Analysis', 'Microsegmentation',
    'Identity Governance', 'Access Certification', 'De-provisioning Automation',
    'Privileged Session Recording', 'Just-in-Time Access', 'Password Vault',
    'HSM Management', 'Key Rotation', 'Certificate Pinning',
    'Content Security Policy', 'CORS Configuration', 'Rate Limiting',
    'Input Validation', 'Output Encoding', 'SQL Injection Prevention',
    'XSS Prevention', 'CSRF Protection', 'Security Headers',
    'API Gateway Security', 'OAuth Implementation', 'Token Management',
    'Data Retention Policy', 'Data Disposal Procedures', 'Media Sanitization',
    'Environmental Controls', 'Power Redundancy', 'Climate Control',
  ];

  for (let i = 0; i < additionalNames.length; i++) {
    const status = statuses[(controlIdx + i) % statuses.length]!;
    const ownerId = ownerIds[(controlIdx + i) % ownerIds.length]!;
    const daysAgo = Math.floor(Math.random() * 60) + 1;
    const nextReviewDays = Math.floor(Math.random() * 90) + 1;
    const ctlNum = controlIdx + i + 1;

    controls.push({
      id: `ctrl-${String(ctlNum).padStart(3, '0')}`,
      controlId: `CTL-${String(ctlNum).padStart(4, '0')}`,
      name: additionalNames[i]!,
      description: `Implementation and maintenance of ${additionalNames[i]!.toLowerCase()} controls`,
      implementationGuidance: `Establish ${additionalNames[i]!.toLowerCase()} procedures and technical controls`,
      testProcedure: `Verify ${additionalNames[i]!.toLowerCase()} is operating effectively`,
      status,
      ownerId,
      evidenceCount: Math.floor(Math.random() * 5),
      lastReviewed: new Date(Date.now() - daysAgo * 86400000).toISOString(),
      nextReview: new Date(Date.now() + nextReviewDays * 86400000).toISOString(),
      reviewCadence: 'quarterly',
      frameworkRequirements: [],
      activity: [],
      createdAt: new Date(Date.now() - (365 + ctlNum) * 86400000).toISOString(),
      updatedAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
      createdBy: 'p1',
    });
  }

  return controls;
}

export const controls: Control[] = makeControls();
