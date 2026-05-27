import type { Vendor, VendorTier } from "../types";

function vendor(
  id: string, name: string, category: string, tier: VendorTier,
  website: string, description: string, contactName: string, contactEmail: string,
  contractStart: string, contractEnd: string, monthlySpend: number,
  questionnairePct: number, lastReviewedAt: string | null,
  linkedRiskIds: string[],
): Vendor {
  return {
    id, name, category, tier, website, description,
    primaryContactName: contactName, primaryContactEmail: contactEmail,
    contractStart, contractEnd, monthlySpend,
    questionnaireCompletionPct: questionnairePct, lastReviewedAt,
    linkedRiskIds, activity: [],
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-10-01T09:00:00Z",
    createdBy: "P-001",
  };
}

export const VENDORS: Vendor[] = [
  vendor("VND-001", "Amazon Web Services", "Cloud Infrastructure", "critical", "https://aws.amazon.com", "Primary cloud infrastructure provider. Hosts all production systems, databases, and storage.", "Sarah Thompson", "aws-tam@amazon.com", "2022-01-01", "2026-12-31", 45000, 100, "2024-09-15", ["RSK-007", "RSK-034"]),
  vendor("VND-002", "Datadog", "Observability & Monitoring", "high", "https://www.datadoghq.com", "Application performance monitoring, log management, and security monitoring platform.", "Marcus Chen", "enterprise@datadoghq.com", "2023-03-01", "2025-02-28", 8500, 85, "2024-08-01", ["RSK-002"]),
  vendor("VND-003", "Snowflake", "Data Warehouse", "critical", "https://www.snowflake.com", "Cloud data warehouse storing customer analytics data and business intelligence.", "Jennifer Kim", "jennifer.kim@snowflake.com", "2023-06-01", "2025-05-31", 12000, 72, "2024-07-01", ["RSK-002", "RSK-007"]),
  vendor("VND-004", "Okta", "Identity & Access Management", "critical", "https://www.okta.com", "Identity provider for SSO, MFA, and access management across all corporate applications.", "David Park", "david.park@okta.com", "2022-09-01", "2025-08-31", 6500, 100, "2024-09-01", ["RSK-005", "RSK-017"]),
  vendor("VND-005", "Figma", "Design Tools", "medium", "https://www.figma.com", "Collaborative design platform used by product and design teams.", "Alex Rivera", "enterprise@figma.com", "2023-01-01", "2024-12-31", 1200, 60, "2024-06-01", []),
  vendor("VND-006", "Slack", "Communications", "high", "https://slack.com", "Primary business communication platform. May contain sensitive project discussions and shared files.", "Emily Watson", "enterprise@slack.com", "2022-06-01", "2025-05-31", 4200, 90, "2024-08-15", ["RSK-003"]),
  vendor("VND-007", "GitHub", "Source Code Management", "critical", "https://github.com", "Source code repository and CI/CD platform hosting all application code.", "Chris Lee", "enterprise@github.com", "2022-01-01", "2025-12-31", 2800, 95, "2024-09-01", ["RSK-025", "RSK-018"]),
  vendor("VND-008", "Stripe", "Payment Processing", "critical", "https://stripe.com", "Payment processing platform. Tokenizes cardholder data, reducing PCI scope.", "Rachel Green", "enterprise@stripe.com", "2021-03-01", "2026-02-28", 3500, 100, "2024-10-01", ["RSK-009"]),
  vendor("VND-009", "HubSpot", "CRM", "medium", "https://www.hubspot.com", "Customer relationship management and marketing automation platform.", "Tom Wilson", "tom.wilson@hubspot.com", "2023-04-01", "2025-03-31", 2100, 45, "2024-05-01", ["RSK-002"]),
  vendor("VND-010", "Notion", "Documentation", "low", "https://www.notion.so", "Internal knowledge base and documentation platform.", "Amy Chen", "enterprise@notion.so", "2023-07-01", "2025-06-30", 800, 30, null, []),
  vendor("VND-011", "Vercel", "Frontend Deployment", "high", "https://vercel.com", "Frontend deployment and hosting platform for customer-facing web applications.", "Jake Morris", "enterprise@vercel.com", "2023-02-01", "2025-01-31", 1800, 65, "2024-07-15", ["RSK-007"]),
  vendor("VND-012", "Linear", "Project Management", "low", "https://linear.app", "Engineering project management and issue tracking platform.", "Sofia Martinez", "enterprise@linear.app", "2023-09-01", "2025-08-31", 600, 25, null, []),
];
