import type { Risk, RiskStatus, RiskTreatment } from '../types';
import { controls } from './controls';

const riskDefs: Array<{
  title: string;
  description: string;
  likelihood: number;
  impact: number;
  treatment: RiskTreatment;
  status: RiskStatus;
  linkedControlIdx: number[];
}> = [
  { title: 'Inadequate logging on customer-data services', description: 'Current logging may not capture all access patterns to customer PII', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [10, 19] },
  { title: 'Third-party SaaS without DPA in place', description: 'Several SaaS vendors lack formal Data Processing Agreements', likelihood: 4, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [25, 46] },
  { title: 'Delayed access-revocation on offboarded employees', description: 'Average time to revoke access after termination is 48 hours', likelihood: 3, impact: 5, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [15, 16] },
  { title: 'Single point of failure in production database', description: 'Primary database lacks automatic failover capability', likelihood: 2, impact: 5, treatment: 'mitigate', status: 'assessed', linkedControlIdx: [22, 23] },
  { title: 'Insufficient encryption key rotation', description: 'Encryption keys not rotated on recommended schedule', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [34] },
  { title: 'Shadow IT adoption by marketing team', description: 'Marketing team using unapproved SaaS tools for analytics', likelihood: 4, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [25] },
  { title: 'Unpatched critical vulnerabilities in staging', description: 'Multiple critical CVEs pending in staging environment', likelihood: 4, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [19, 24] },
  { title: 'Insufficient disaster recovery testing', description: 'DR procedures not tested in 6 months', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'identified', linkedControlIdx: [22, 23] },
  { title: 'Phishing susceptibility among new hires', description: 'New employee phishing click rate at 12%', likelihood: 4, impact: 3, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [0, 1] },
  { title: 'Vendor lock-in with cloud provider', description: 'Heavy dependency on AWS-specific services limits migration options', likelihood: 2, impact: 3, treatment: 'accept', status: 'accepted', linkedControlIdx: [25] },
  { title: 'API rate limiting not configured', description: 'Public APIs lack proper rate limiting controls', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [18] },
  { title: 'Inconsistent data classification', description: 'Data classification labels not applied consistently', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'assessed', linkedControlIdx: [32] },
  { title: 'Mobile device management gaps', description: 'BYOD devices not fully enrolled in MDM', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [17] },
  { title: 'Credential stuffing risk on login', description: 'No bot detection or credential stuffing protection on auth endpoint', likelihood: 4, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [14, 18] },
  { title: 'Compliance documentation gaps for GDPR', description: 'Several processing activities missing required GDPR documentation', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'identified', linkedControlIdx: [45, 49] },
  { title: 'Insider threat from privileged users', description: 'Privileged accounts not subject to enhanced monitoring', likelihood: 2, impact: 5, treatment: 'mitigate', status: 'assessed', linkedControlIdx: [14, 16] },
  { title: 'Third-party code dependency vulnerabilities', description: 'Open source dependencies with known vulnerabilities', likelihood: 4, impact: 3, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [24, 35] },
  { title: 'Inadequate incident response communications', description: 'Stakeholder notification process not clearly defined', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [20] },
  { title: 'Data retention exceeding legal requirements', description: 'Some data retained beyond required retention period', likelihood: 3, impact: 2, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [46, 47] },
  { title: 'Physical security at satellite office', description: 'Satellite office lacks badge access controls', likelihood: 2, impact: 3, treatment: 'accept', status: 'accepted', linkedControlIdx: [17] },
  { title: 'SOC analyst coverage gaps', description: '24/7 SOC coverage not maintained during weekends', likelihood: 3, impact: 4, treatment: 'transfer', status: 'mitigating', linkedControlIdx: [10, 20] },
  { title: 'Weak password policy enforcement', description: 'Current password policy does not meet latest NIST guidelines', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [14] },
  { title: 'Uncontrolled data exfiltration via USB', description: 'USB storage devices not restricted on workstations', likelihood: 2, impact: 4, treatment: 'mitigate', status: 'identified', linkedControlIdx: [17, 33] },
  { title: 'Lack of formal change management for infrastructure', description: 'Infrastructure changes not following formal CAB process', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'assessed', linkedControlIdx: [21] },
  { title: 'Customer data exposure via misconfigured S3 bucket', description: 'Risk of accidental public exposure of customer data', likelihood: 2, impact: 5, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [34, 35] },
  { title: 'Compliance fatigue leading to control drift', description: 'Controls gradually losing effectiveness over time', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [10, 11] },
  { title: 'Third-party penetration test findings backlog', description: 'Multiple critical findings from last pentest still open', likelihood: 4, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [19, 24] },
  { title: 'Insufficient monitoring of admin actions', description: 'Admin actions in production not fully logged or alerted', likelihood: 3, impact: 5, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [10, 14] },
  { title: 'Lack of formal risk acceptance process', description: 'Risk acceptance decisions not documented or tracked', likelihood: 2, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [7] },
  { title: 'Vendor security assessment delays', description: 'Vendor risk assessments taking over 30 days to complete', likelihood: 3, impact: 2, treatment: 'mitigate', status: 'assessed', linkedControlIdx: [25] },
  { title: 'Data residency concerns for EU customers', description: 'Some EU customer data processed outside approved regions', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [45, 46] },
  { title: 'Inadequate post-mortem process', description: 'Post-mortems not consistently conducted or tracked', likelihood: 3, impact: 3, treatment: 'mitigate', status: 'identified', linkedControlIdx: [20] },
  { title: 'Credential management in CI/CD', description: 'Secrets not fully managed through secrets management solution', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [24, 35] },
  { title: 'Audit trail tampering risk', description: 'Audit logs not stored in tamper-proof storage', likelihood: 2, impact: 5, treatment: 'mitigate', status: 'assessed', linkedControlIdx: [10] },
  { title: 'Business email compromise susceptibility', description: 'No DMARC enforcement on company domains', likelihood: 3, impact: 4, treatment: 'mitigate', status: 'mitigating', linkedControlIdx: [18] },
];

export const risks: Risk[] = riskDefs.map((def, i) => ({
  id: `risk-${String(i + 1).padStart(3, '0')}`,
  title: def.title,
  description: def.description,
  ownerId: ['p1', 'p2', 'p7', 'p12'][i % 4]!,
  likelihood: def.likelihood,
  impact: def.impact,
  inherentScore: def.likelihood * def.impact,
  residualScore: Math.max(1, def.likelihood * def.impact - Math.floor(Math.random() * 6)),
  treatment: def.treatment,
  status: def.status,
  nextReview: new Date(Date.now() + (30 + i * 5) * 86400000).toISOString(),
  linkedControlIds: def.linkedControlIdx.map((idx) => controls[idx % controls.length]!.id),
  treatmentPlan: [],
  activity: [],
  createdAt: new Date(Date.now() - (90 + i * 10) * 86400000).toISOString(),
  updatedAt: new Date(Date.now() - (10 + i * 2) * 86400000).toISOString(),
  createdBy: 'p1',
}));
