/* file: src/pages/landing/LandingData.ts */

export const logos = ['ApexSec', 'DataGuard', 'ComplyAI', 'TrustLayer', 'ShieldStack', 'RiskForge', 'AuditFlow'];

export const features = [
  { icon: '\u{1F6E1}\uFE0F', title: 'Frameworks', bullets: ['SOC 2, ISO 27001, HIPAA, GDPR', 'Automated control mapping', 'Cross-framework gap analysis'] },
  { icon: '\u{1F3AF}', title: 'Controls', bullets: ['Central control library', 'Status tracking & evidence linking', 'Automated testing schedules'] },
  { icon: '\u{1F4CB}', title: 'Evidence', bullets: ['Continuous collection pipeline', 'Auto-expiry notifications', 'Audit-ready packaging'] },
  { icon: '\u26A0\uFE0F', title: 'Risks', bullets: ['Risk register with scoring', 'Heat map visualization', 'Treatment plan tracking'] },
  { icon: '\u{1F3E2}', title: 'Vendors', bullets: ['Tier-based risk assessment', 'Questionnaire automation', 'Contract management'] },
  { icon: '\u{1F50D}', title: 'Audits', bullets: ['End-to-end audit management', 'Evidence request workflows', 'Findings tracking & remediation'] },
  { icon: '\u{1F6A8}', title: 'Incidents', bullets: ['Incident tracking & timelines', 'Post-mortem automation', 'Severity-based escalation'] },
  { icon: '\u{1F4C4}', title: 'Policies', bullets: ['Version-controlled policies', 'Approval workflows', 'Diff-based review'] },
];

export const pricingPlans = [
  { name: 'Growth', price: '$1,200', period: '/month', popular: false, features: ['Up to 50 controls', '3 framework mappings', '5 user seats', 'Email support', 'Evidence collection'] },
  { name: 'Scale', price: '$2,400', period: '/month', popular: true, features: ['Up to 150 controls', 'All framework mappings', '15 user seats', 'Priority support', 'API access', 'Custom integrations'] },
  { name: 'Enterprise', price: 'Custom', period: '', popular: false, features: ['Unlimited controls', 'All frameworks + custom', 'Unlimited users', 'Dedicated support', 'SSO/SCIM', 'On-prem option', 'SLA guarantee'] },
];

export const faqs = [
  { q: 'How long does implementation take?', a: 'Most teams go from zero to audit-ready in 4-6 weeks. Our onboarding team helps you map your first framework and set up evidence collection within the first week.' },
  { q: 'Can my external auditors access the platform?', a: 'Yes. You can grant read-only auditor access with a dedicated view. Your SOC 2 or ISO 27001 assessor can review evidence and request additional items directly through the platform.' },
  { q: 'How long is evidence retained?', a: 'Evidence is retained for the duration of your subscription plus 12 months. Expired evidence is clearly marked and you can re-collect with one click.' },
  { q: 'Do you support SSO?', a: 'Yes, we support SAML 2.0 and OIDC-based SSO on all paid plans. SCIM provisioning is available on the Enterprise plan.' },
  { q: 'Can we self-host?', a: 'HelixGRC is a cloud-native SaaS platform. An on-premises deployment option is available for Enterprise customers.' },
  { q: 'Where is data stored?', a: 'By default, data is stored in US East with automatic replication to US West. EU data residency is available on Scale and Enterprise.' },
  { q: 'How does pricing scale?', a: 'Growth and Scale plans have fixed pricing. Enterprise pricing is custom — contact our sales team.' },
  { q: 'Can we migrate from another GRC tool?', a: 'Yes. Our migration team can import controls, evidence, risks, and vendor data from common GRC platforms.' },
];