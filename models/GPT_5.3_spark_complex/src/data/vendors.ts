import { createRng, dateNowShift } from './seed';
import type { Vendor, VendorTier } from '@/types/domain';

const rng = createRng(77);
const categories = [
  'Cloud infra',
  'Observability',
  'Auth',
  'Design',
  'Communication',
  'Source control',
  'Payments',
  'Marketing',
  'Productivity',
  'Hosting',
  'Dev tools',
  'Support',
];

const names = [
  'AWS',
  'Datadog',
  'Snowflake',
  'Okta',
  'Figma',
  'Slack',
  'GitHub',
  'Stripe',
  'HubSpot',
  'Notion',
  'Vercel',
  'Linear',
];

const tiers: VendorTier[] = ['critical', 'high', 'medium', 'low'];

const vendors: Vendor[] = names.map((name, index) => ({
  id: `vendor-${index + 1}`,
  name,
  category: categories[index % categories.length] ?? 'Service',
  tier: tiers[index % tiers.length]!,
  monthlySpend: Math.round((25000 + rng() * 185000) * 100) / 100,
  contractStart: dateNowShift(-150 - Math.floor(rng() * 300)),
  contractEnd: dateNowShift(40 + Math.floor(rng() * 400)),
  createdAt: dateNowShift(-320 + index),
  updatedAt: dateNowShift(-20 + index),
  createdBy: 'person-13',
  ownerId: `person-${String((index % 15) + 1).padStart(2, '0')}`,
  questionnaireCompletion: Math.round((55 + rng() * 45) * 100) / 100,
  activity: [],
}));

export default vendors;
