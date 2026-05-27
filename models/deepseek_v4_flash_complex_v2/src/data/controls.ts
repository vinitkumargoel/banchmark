/* file: src/data/controls.ts */

import type { Control, ControlStatus, FrameworkKey } from '../types/index.ts';

const statuses: ControlStatus[] = ['implemented', 'implemented', 'implemented', 'implemented', 'implemented', 'implemented', 'implemented', 'in_progress', 'in_progress', 'in_progress', 'needs_review', 'needs_review', 'failing', 'failing', 'not_started'];

const controlNames: string[] = [
  'Access review policy', 'Authentication mechanism', 'Authorization matrix', 'Backup procedures',
  'Business continuity plan', 'Change approval process', 'Code review process', 'Configuration management',
  'Data classification scheme', 'Data retention schedule', 'Disaster recovery plan', 'Encryption standards',
  'Endpoint protection', 'Event logging policy', 'Firewall configuration', 'Hardening standards',
  'Identity management', 'Incident response plan', 'Intrusion detection', 'Key management policy',
  'Malware protection', 'Multi-factor authentication', 'Network segmentation', 'Patch management',
  'Penetration testing schedule', 'Phishing awareness', 'Physical access control', 'Privacy impact assessment',
  'Risk assessment process', 'Role-based access control', 'Secure coding guidelines', 'Security awareness training',
  'Session management', 'Software supply chain', 'Threat modeling process', 'Third-party due diligence',
  'Audit log review', 'Vulnerability scanning', 'Web application firewall', 'Wireless security',
  'Data loss prevention', 'Secrets management', 'API security controls', 'Container security',
  'Cloud security posture', 'DevSecOps pipeline', 'CI/CD pipeline security', 'Database encryption',
  'Host intrusion prevention', 'Network access control', 'Privileged access management', 'Asset inventory',
  'Software inventory', 'Vendor risk management', 'Data masking policy', 'Anomaly detection',
  'Security incident reporting', 'Business impact analysis', 'Acceptable use policy', 'Data transfer controls',
  'Remote access policy', 'Mobile device management', 'Workstation security', 'Server hardening',
  'Load balancer config', 'DNS security', 'Certificate management', 'Email security gateway',
  'SIEM integration', 'Threat intelligence feed', 'Red team exercise', 'Blue team exercise',
  'Compliance automation', 'Control testing schedule', 'Evidence collection process', 'Control owner assignment',
  'Risk register maintenance', 'Policy review cycle', 'Training completion tracking', 'Vendor SLA monitoring',
  'Contract review process', 'Data processing agreement', 'Sub-processor management', 'Cross-border data transfer',
  'Data protection impact assessment', 'Consent management', 'Data subject access request', 'Breach notification process',
  'Records of processing', 'Privacy by design review', 'Cookie consent management', 'User access termination',
  'Access certification campaign', 'Password policy enforcement', 'Account lockout policy', 'Service account management',
  'Emergency access process', 'Separation of duties', 'Job rotation policy', 'Background check process',
  'Confidentiality agreement', 'Information classification', 'Secure disposal policy', 'Clean desk policy',
  'Visitor management', 'Environmental controls', 'Power redundancy', 'Network monitoring',
  'Capacity planning', 'Release management', 'Environment parity', 'Feature flag management',
  'A/B testing governance', 'Experimentation framework', 'API versioning', 'Deprecation policy',
  'Documentation standards', 'Runbook maintenance', 'Incident classification', 'Escalation matrix',
  'Post-mortem process', 'Root cause analysis', 'Customer notification policy', 'Regulatory reporting',
];

const people = ['P-001', 'P-002', 'P-003', 'P-004', 'P-005', 'P-006', 'P-007', 'P-008', 'P-009', 'P-010', 'P-011', 'P-012', 'P-013', 'P-014'];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

const rand = seededRandom(42);

function randomDate(daysAgo: number): string {
  const d = new Date(Date.now() - rand() * daysAgo * 86400000);
  return d.toISOString();
}

function randomFutureDate(daysAhead: number): string {
  const d = new Date(Date.now() + rand() * daysAhead * 86400000);
  return d.toISOString();
}

const frameworksList: FrameworkKey[] = ['soc2', 'iso27001', 'hipaa', 'gdpr', 'pci_dss'];
const frameworkReqNames: Record<string, string[]> = {
  soc2: ['CC1.1', 'CC1.2', 'CC1.3', 'CC1.4', 'CC2.1', 'CC2.2', 'CC2.3', 'CC3.1', 'CC3.2', 'CC3.3', 'CC3.4', 'CC4.1', 'CC4.2', 'CC5.1', 'CC5.2', 'CC5.3', 'CC6.1', 'CC6.2', 'CC6.3', 'CC6.4', 'CC6.5', 'CC6.6', 'CC6.7', 'CC6.8', 'CC7.1', 'CC7.2', 'CC7.3', 'CC7.4', 'CC7.5', 'CC8.1', 'CC8.2', 'CC8.3'],
  iso27001: ['A.5.1', 'A.5.2', 'A.6.1', 'A.6.2', 'A.7.1', 'A.7.2', 'A.7.3', 'A.8.1', 'A.8.2', 'A.8.3', 'A.9.1', 'A.9.2', 'A.9.3', 'A.9.4', 'A.10.1', 'A.11.1', 'A.11.2', 'A.12.1', 'A.12.2', 'A.12.3', 'A.12.4', 'A.12.5', 'A.12.6', 'A.12.7', 'A.13.1', 'A.13.2', 'A.14.1', 'A.14.2', 'A.15.1', 'A.15.2', 'A.16.1', 'A.17.1', 'A.18.1'],
  hipaa: ['Admin-1', 'Admin-2', 'Admin-3', 'Admin-4', 'Admin-5', 'Admin-6', 'Admin-7', 'Admin-8', 'Admin-9', 'Admin-10', 'Phys-1', 'Phys-2', 'Phys-3', 'Phys-4', 'Phys-5', 'Phys-6', 'Phys-7', 'Tech-1', 'Tech-2', 'Tech-3', 'Tech-4', 'Tech-5', 'Tech-6', 'Tech-7', 'Tech-8'],
  gdpr: ['Art-5', 'Art-6', 'Art-7', 'Art-12', 'Art-13', 'Art-14', 'Art-15', 'Art-16', 'Art-17', 'Art-18', 'Art-19', 'Art-20', 'Art-21', 'Art-22', 'Art-32', 'Art-33', 'Art-34', 'Art-35', 'Art-46'],
  pci_dss: ['Req-1', 'Req-2', 'Req-3', 'Req-4', 'Req-5', 'Req-6', 'Req-7', 'Req-8', 'Req-9', 'Req-10', 'Req-11', 'Req-12'],
};

const categoryIds: Record<string, string[]> = {
  soc2: ['SOC-CC1', 'SOC-CC2', 'SOC-CC3', 'SOC-CC4', 'SOC-CC5', 'SOC-CC6', 'SOC-CC7', 'SOC-CC8', 'SOC-CC9'],
  iso27001: ['ISO-A5', 'ISO-A6', 'ISO-A7', 'ISO-A8', 'ISO-A9', 'ISO-A10', 'ISO-A11', 'ISO-A12', 'ISO-A13', 'ISO-A14', 'ISO-A15', 'ISO-A16', 'ISO-A17', 'ISO-A18'],
  hipaa: ['HIPAA-ADMIN', 'HIPAA-PHYS', 'HIPAA-TECH'],
  gdpr: ['GDPR-DATA', 'GDPR-RIGHTS', 'GDPR-SEC', 'GDPR-BREACH'],
  pci_dss: ['PCI-BUILD', 'PCI-DATA', 'PCI-VULN', 'PCI-ACCESS', 'PCI-MONITOR'],
};

export const controls: Control[] = [];

let controlIdx = 0;
for (const fw of frameworksList) {
  const cats = categoryIds[fw]!;
  const numControls = fw === 'soc2' ? 30 : fw === 'iso27001' ? 28 : fw === 'hipaa' ? 22 : fw === 'gdpr' ? 20 : 22;

  for (let i = 0; i < numControls; i++) {
    const cat = cats[i % cats.length]!;
    const status = statuses[Math.floor(rand() * statuses.length)]!;

    const mappedFrameworks: FrameworkKey[] = [fw];
    if (rand() > 0.6) {
      const otherFw = frameworksList[Math.floor(rand() * frameworksList.length)]!;
      if (otherFw !== fw) mappedFrameworks.push(otherFw);
    }

    const allReqs = mappedFrameworks.flatMap((mf) => {
      const mReqs = frameworkReqNames[mf]!;
      const mReq = mReqs[Math.floor(rand() * mReqs.length)]!;
      return [{ frameworkKey: mf, requirementId: mReq, requirementName: `${mf.toUpperCase()}-${mReq}` }];
    });

    const ctrlName = controlNames[controlIdx % controlNames.length]!;
    controlIdx++;

    const hasLastReviewed = rand() > 0.3;

    controls.push({
      id: `CTL-${String(controls.length + 1).padStart(5, '0')}`,
      name: ctrlName,
      description: `Controls and manages ${ctrlName.toLowerCase()} across the organization.`,
      implementationGuidance: `Implement ${ctrlName.toLowerCase()} according to ${mappedFrameworks.join(', ')} requirements.`,
      testProcedure: `Verify ${ctrlName.toLowerCase()} is properly implemented and operating effectively.`,
      status,
      ownerId: people[Math.floor(rand() * people.length)]!,
      frameworkRequirements: allReqs,
      evidenceCount: Math.floor(rand() * 8),
      ...(hasLastReviewed ? { lastReviewed: randomDate(180) } : {}),
      nextReview: randomFutureDate(120),
      reviewCadence: 90,
      categoryId: cat,
      frameworkKey: fw,
      createdAt: randomDate(365),
      updatedAt: randomDate(30),
      activity: [],
    });
  }
}

console.log(`Generated ${controls.length} controls`);