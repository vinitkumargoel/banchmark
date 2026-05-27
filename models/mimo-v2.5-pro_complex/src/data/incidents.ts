import type { Incident, IncidentSeverity, IncidentState } from "../types";

const incidentTitles = [
  "Brief degradation in API auth path",
  "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications",
  "Elevated error rates in payment processing service",
  "Expired TLS certificate on internal dashboard",
  "Suspected phishing attempt targeting finance team",
  "Database connection pool exhaustion in EU region",
  "Misconfigured S3 bucket exposed in CI pipeline",
  "DDoS attempt mitigated by edge CDN",
  "Third-party library critical vulnerability disclosure",
  "Employee laptop theft at airport",
  "API key accidentally committed to public repo",
  "Production database accidentally queried from staging",
  "Rate limiting bypass discovered in legacy API",
  "MFA bypass discovered in admin console",
  "Unauthorized network scan detected from external IP",
  "Customer data export exceeding authorized scope",
  "Service account credentials found in logs",
  "CDN cache poisoning attempt detected",
  "Backup restoration failure during DR drill",
  "Email delivery service sending to wrong recipients",
  "Security group misconfiguration in new AWS account",
  "Monitoring alert pipeline failure during incident",
  "Credential stuffing attack on customer portal",
  "Internal wiki accidentally published externally",
];

const states: IncidentState[] = ["open", "investigating", "mitigated", "resolved", "closed"];
const severities: IncidentSeverity[] = ["sev1", "sev2", "sev3", "sev4"];
const ownerIds = ["p01", "p03", "p05", "p07", "p09", "p13", "p14"];

export function createIncidents(): Incident[] {
  return incidentTitles.map((title, i) => {
    const seed = i * 9 + 5;
    const severity = severities[seed % severities.length]!;
    const state = states[seed % states.length]!;
    const ownerId = ownerIds[seed % ownerIds.length]!;
    const daysAgo = (seed % 270) + 1;
    const detectedAt = new Date(Date.now() - daysAgo * 86400000).toISOString();
    const hoursToMitigate = severity === "sev1" ? (seed % 4) + 1 : (seed % 48) + 2;
    const hoursToResolve = hoursToMitigate + (seed % 72) + 4;

    const mitigatedAt = state !== "open"
      ? new Date(new Date(detectedAt).getTime() + hoursToMitigate * 3600000).toISOString()
      : null;

    const resolvedAt = state === "resolved" || state === "closed"
      ? new Date(new Date(detectedAt).getTime() + hoursToResolve * 3600000).toISOString()
      : null;

    const closedAt = state === "closed"
      ? new Date(new Date(detectedAt).getTime() + (hoursToResolve + 24) * 3600000).toISOString()
      : null;

    return {
      id: `INC-${String(i + 1).padStart(5, "0")}`,
      title,
      description: `Incident report: ${title}. Detected through automated monitoring and confirmed by security team.`,
      severity,
      state,
      ownerId,
      detectedAt,
      mitigatedAt,
      resolvedAt,
      closedAt,
      affectedSystems: ["api-gateway", "auth-service", "payment-service"].slice(0, (seed % 3) + 1),
      postMortem: state === "closed" || state === "resolved"
        ? `Post-mortem for ${title}: Root cause identified and remediation verified.`
        : null,
      createdAt: detectedAt,
      updatedAt: closedAt ?? resolvedAt ?? mitigatedAt ?? detectedAt,
      createdBy: ownerId,
      activity: [],
    };
  });
}
