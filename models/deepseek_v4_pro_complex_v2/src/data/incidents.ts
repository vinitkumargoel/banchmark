// file: src/data/incidents.ts
import type { Incident } from "../types";
import { createRng, randomDate, pick, randomInt } from "./seed";
import { people } from "./people";

const rng = createRng(88888);
const now = new Date().toISOString();
const severities = ["sev1", "sev2", "sev3", "sev4"] as const;
const states = ["open", "investigating", "mitigated", "resolved", "closed"] as const;

const incidentTitles = [
  "Brief degradation in API auth path",
  "Unauthorized read on staging bucket discovered by routine review",
  "Vendor outage affecting customer notifications",
  "Suspicious login from foreign IP detected by IdP",
  "Database CPU spike causing intermittent query timeouts",
  "DNS resolution failure for primary domain — 8 min outage",
  "Phishing campaign targeting engineering team — 3 users clicked",
  "Secrets accidentally committed to public repo — revoked within 15 min",
  "WAF rule misconfiguration allowed OWASP probe traffic",
  "CDN cache poisoning attempt on marketing site",
  "DDoS attack on API gateway — mitigated by CloudFlare",
  "RDS instance disk full — automated alerts delayed by 45 min",
  "SSL certificate expiry for monitoring dashboard",
  "Unauthorized IAM role assumption by third-party tool",
  "Information disclosure via verbose error messages in staging",
  "MFA bypass attempt on executive accounts — blocked",
  "Data exfiltration alert from DLP — false positive",
  "Container escape vulnerability patched — no exploitation detected",
  "GitHub Actions runner token leaked in build log",
  "Privileged access escalation via compromised service account",
  "Region-wide AWS outage affecting multi-AZ failover",
  "Malware detected on contractor laptop — isolated",
  "Email spoofing campaign impersonating CEO",
  "SSO outage — manual account provisioning for 2 hours",
  "Zero-day in web framework — mitigated with WAF rule",
];

function generateIncidents(): Incident[] {
  const ownerIds = people.map((p) => p.id);

  return incidentTitles.map((title, i) => {
    const severity = pick([...severities], rng);
    const state = pick([...states], rng);
    const detectedAt = randomDate(5, 270, rng);
    const mitigatedHours = state === "open" || state === "investigating" ? null : randomInt(1, 48, rng);
    const resolvedHours = state === "resolved" || state === "closed" ? (mitigatedHours ?? 0) + randomInt(1, 72, rng) : null;

    return {
      id: `INC-${String(i + 1).padStart(5, "0")}`,
      title,
      description: `Security incident: ${title}. Investigation conducted per IR plan.`,
      severity,
      state,
      ownerId: pick(ownerIds, rng),
      detectedAt,
      timeToMitigate: mitigatedHours,
      timeToResolve: resolvedHours,
      timeline: [
        { id: `TE-${i + 1}-1`, timestamp: detectedAt, actorId: "P-00012", action: "detected", description: "Incident detected by monitoring system" },
        { id: `TE-${i + 1}-2`, timestamp: randomDate(0, 1, rng), actorId: pick(ownerIds, rng), action: "acknowledged", description: "Incident acknowledged by on-call engineer" },
      ],
      affectedSystems: pick([["API Gateway"], ["Database"], ["Authentication"], ["CDN"], ["Container Registry"]], rng),
      postMortem: state === "closed" ? "Post-mortem completed with 5 action items." : "",
      activity: [],
      comments: [],
      createdAt: detectedAt,
      updatedAt: now,
      createdBy: "P-00001",
    };
  });
}

export const incidents: Incident[] = generateIncidents();