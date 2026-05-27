/* file: src/data/vendors.ts */

import type { Vendor } from '../types/index.ts';

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = seededRandom(55);

const vendorData: { name: string; category: string; tier: Vendor['tier']; monthlySpend: number; }[] = [
  { name: 'AWS', category: 'Cloud Infrastructure', tier: 'critical', monthlySpend: 145000 },
  { name: 'Datadog', category: 'Observability', tier: 'critical', monthlySpend: 42000 },
  { name: 'Snowflake', category: 'Data Warehouse', tier: 'high', monthlySpend: 38000 },
  { name: 'Okta', category: 'Identity & Auth', tier: 'critical', monthlySpend: 18000 },
  { name: 'Figma', category: 'Design', tier: 'medium', monthlySpend: 4500 },
  { name: 'Slack', category: 'Communication', tier: 'high', monthlySpend: 12000 },
  { name: 'GitHub', category: 'Source Control', tier: 'critical', monthlySpend: 15000 },
  { name: 'Stripe', category: 'Payments', tier: 'critical', monthlySpend: 28000 },
  { name: 'HubSpot', category: 'Marketing', tier: 'medium', monthlySpend: 8500 },
  { name: 'Notion', category: 'Productivity', tier: 'low', monthlySpend: 3200 },
  { name: 'Vercel', category: 'Hosting', tier: 'high', monthlySpend: 22000 },
  { name: 'Linear', category: 'Dev Tools', tier: 'low', monthlySpend: 2800 },
];

const dataSources = ['Customer data', 'Usage analytics', 'Configuration data', 'None'];
const dataRegions = ['US East', 'US West', 'EU', 'Global'];
const owners = ['P-001', 'P-002', 'P-003', 'P-004', 'P-005'];

export const vendors: Vendor[] = vendorData.map((v, i) => {
  const contractStart = new Date(Date.now() - rand() * 365 * 3 * 86400000);
  const contractEnd = new Date(contractStart.getTime() + rand() * 365 * 86400000);
  return {
    id: `VND-${String(i + 1).padStart(4, '0')}`,
    name: v.name,
    category: v.category,
    tier: v.tier,
    monthlySpend: v.monthlySpend,
    contractStart: contractStart.toISOString(),
    contractEnd: contractEnd.toISOString(),
    questionnaireCompletion: Math.floor(rand() * 100),
    ownerId: owners[i % owners.length]!,
    contactInfo: `security@${v.name.toLowerCase().replace(/[^a-z]/g, '')}.com`,
    services: `${v.category} services for production and development environments.`,
    dataProcessed: dataSources[Math.floor(rand() * dataSources.length)]!,
    dataResidency: dataRegions[Math.floor(rand() * dataRegions.length)]!,
    riskIds: [],
    createdAt: contractStart.toISOString(),
    updatedAt: new Date().toISOString(),
    activity: [],
  };
});