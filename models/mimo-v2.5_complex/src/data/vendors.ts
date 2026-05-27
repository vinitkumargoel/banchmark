import type { Vendor, VendorCategory, VendorTier } from '../types';

interface VendorDef {
  name: string;
  category: VendorCategory;
  tier: VendorTier;
  monthlySpend: number;
  questionnaireCompletion: number;
  ownerId: string;
  services: string[];
  dataProcessed: string;
  dataResidency: string;
}

const vendorDefs: VendorDef[] = [
  { name: 'AWS', category: 'cloud_infra', tier: 'critical', monthlySpend: 48500, questionnaireCompletion: 92, ownerId: 'p1', services: ['Compute', 'Storage', 'Database', 'Networking', 'IAM'], dataProcessed: 'Customer PII, application data, infrastructure configs', dataResidency: 'us-east-1, eu-west-1' },
  { name: 'Datadog', category: 'observability', tier: 'high', monthlySpend: 12800, questionnaireCompletion: 88, ownerId: 'p3', services: ['Log management', 'APM', 'Infrastructure monitoring', 'Security monitoring'], dataProcessed: 'Application logs, metrics, traces with potential PII in logs', dataResidency: 'us-east-1' },
  { name: 'Snowflake', category: 'cloud_infra', tier: 'high', monthlySpend: 22400, questionnaireCompletion: 85, ownerId: 'p1', services: ['Data warehouse', 'Data sharing', 'Data pipeline'], dataProcessed: 'Analytics data, aggregated customer metrics', dataResidency: 'us-west-2' },
  { name: 'Okta', category: 'auth', tier: 'critical', monthlySpend: 8900, questionnaireCompletion: 95, ownerId: 'p5', services: ['SSO', 'MFA', 'Lifecycle management', 'Universal Directory'], dataProcessed: 'Employee identity data, authentication logs, access records', dataResidency: 'us-east-1' },
  { name: 'Figma', category: 'design', tier: 'low', monthlySpend: 2400, questionnaireCompletion: 72, ownerId: 'p4', services: ['Design tool', 'Prototyping', 'Design system management'], dataProcessed: 'Design files, comments, team member emails', dataResidency: 'us-east-1' },
  { name: 'Slack', category: 'communication', tier: 'high', monthlySpend: 6200, questionnaireCompletion: 90, ownerId: 'p5', services: ['Messaging', 'File sharing', 'Integrations', 'Workflow builder'], dataProcessed: 'Internal communications, files, user metadata', dataResidency: 'us-east-1' },
  { name: 'GitHub', category: 'source_control', tier: 'critical', monthlySpend: 4800, questionnaireCompletion: 93, ownerId: 'p4', services: ['Source control', 'CI/CD', 'Code review', 'Security scanning'], dataProcessed: 'Source code, secrets in repos, developer activity', dataResidency: 'us-east-1' },
  { name: 'Stripe', category: 'payments', tier: 'critical', monthlySpend: 0, questionnaireCompletion: 97, ownerId: 'p1', services: ['Payment processing', 'Billing', 'Subscription management'], dataProcessed: 'Payment card data (PCI-scoped), customer billing info', dataResidency: 'us-east-1' },
  { name: 'HubSpot', category: 'marketing', tier: 'medium', monthlySpend: 5600, questionnaireCompletion: 78, ownerId: 'p2', services: ['CRM', 'Email marketing', 'Lead tracking', 'Analytics'], dataProcessed: 'Prospect and customer contact data, email engagement', dataResidency: 'us-east-1' },
  { name: 'Notion', category: 'productivity', tier: 'medium', monthlySpend: 3200, questionnaireCompletion: 80, ownerId: 'p5', services: ['Documentation', 'Project management', 'Wiki'], dataProcessed: 'Internal documentation, project data, user content', dataResidency: 'us-east-1' },
  { name: 'Vercel', category: 'hosting', tier: 'high', monthlySpend: 7800, questionnaireCompletion: 86, ownerId: 'p3', services: ['Frontend hosting', 'Edge functions', 'Analytics', 'CI/CD'], dataProcessed: 'Application source code, deployment data, visitor analytics', dataResidency: 'global edge network' },
  { name: 'Linear', category: 'dev_tools', tier: 'medium', monthlySpend: 2800, questionnaireCompletion: 82, ownerId: 'p4', services: ['Issue tracking', 'Project management', 'Roadmap'], dataProcessed: 'Project data, issue details, team member information', dataResidency: 'us-east-1' },
];

export const vendors: Vendor[] = vendorDefs.map((def, i) => {
  const contractStart = new Date(Date.now() - (365 + i * 30) * 86400000);
  const contractEnd = new Date(contractStart.getTime() + 365 * 86400000);

  return {
    id: `vendor-${String(i + 1).padStart(2, '0')}`,
    name: def.name,
    category: def.category,
    tier: def.tier,
    monthlySpend: def.monthlySpend,
    contractStart: contractStart.toISOString(),
    contractEnd: contractEnd.toISOString(),
    questionnaireCompletion: def.questionnaireCompletion,
    ownerId: def.ownerId,
    contactEmail: `security@${def.name.toLowerCase()}.com`,
    services: def.services,
    dataProcessed: def.dataProcessed,
    dataResidency: def.dataResidency,
    activity: [],
    createdAt: new Date(Date.now() - (365 + i * 30) * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - (30 + i * 5) * 86400000).toISOString(),
    createdBy: 'p1',
  };
});
