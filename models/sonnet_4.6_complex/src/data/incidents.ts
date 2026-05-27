import type { Incident, IncidentSeverity, IncidentState } from "../types";

const now = new Date();
const d = (daysAgo: number) => new Date(now.getTime() - daysAgo * 86400000).toISOString();

function incident(
  id: string, title: string, description: string,
  severity: IncidentSeverity, state: IncidentState,
  systems: string[], commanderId: string, assignedToIds: string[],
  detectedAt: string, resolvedAt: string | null,
  linkedControlIds: string[],
): Incident {
  return {
    id, title, description, severity, state,
    affectedSystems: systems, incidentCommanderId: commanderId, assignedToIds,
    detectedAt, resolvedAt, timeline: [], linkedControlIds,
    activity: [], comments: [],
    createdAt: detectedAt, updatedAt: detectedAt, createdBy: commanderId,
  };
}

export const INCIDENTS: Incident[] = [
  incident("INC-001", "Phishing Campaign Targeting Engineering Team", "Sophisticated phishing campaign impersonating GitHub notifications targeting 12 engineers. 2 users clicked link, credentials captured via fake login page.", "sev2", "resolved", ["Okta", "GitHub", "Slack"], "P-001", ["P-009", "P-005"], d(252), d(251), ["CTL-04001", "CTL-04005", "CTL-04055"]),
  incident("INC-002", "Unauthorized Production Database Access Attempt", "SIEM detected multiple failed attempts to access production RDS instance from suspicious IP address in unusual geography.", "sev2", "resolved", ["AWS RDS", "SIEM"], "P-001", ["P-009", "P-003"], d(238), d(237), ["CTL-04012", "CTL-04041", "CTL-04053"]),
  incident("INC-003", "Customer Data Query Anomaly", "Automated monitoring detected anomalous bulk export query from customer-facing API. Investigation confirmed authorized user testing new feature, not a breach.", "sev3", "closed", ["Production API", "AWS RDS"], "P-009", ["P-009", "P-004"], d(224), d(223), ["CTL-04012", "CTL-04041"]),
  incident("INC-004", "Third-Party JavaScript Library Compromise", "npm package 'event-stream' used in development tooling found to contain malicious code. Production systems not affected as package not in production build.", "sev2", "closed", ["CI/CD Pipeline", "npm Registry"], "P-001", ["P-011", "P-004"], d(210), d(208), ["CTL-04024", "CTL-04060"]),
  incident("INC-005", "Brute Force Attack on Admin Portal", "Automated brute force attack against admin portal login endpoint. Attack blocked by rate limiting after 500 attempts. No successful authentication.", "sev3", "resolved", ["Admin Portal"], "P-009", ["P-009"], d(196), d(196), ["CTL-04013", "CTL-04086", "CTL-04001"]),
  incident("INC-006", "Employee Laptop Theft", "Engineer's laptop stolen from coworking space. Device was encrypted with FileVault. Remote wipe initiated. No data breach assessed.", "sev3", "closed", ["Endpoint"], "P-005", ["P-005", "P-002"], d(182), d(180), ["CTL-04067", "CTL-04049"]),
  incident("INC-007", "Exposed S3 Bucket", "Security scan identified S3 bucket with public-read access containing internal deployment artifacts. Bucket was locked down within 2 hours of detection.", "sev2", "closed", ["AWS S3"], "P-001", ["P-003", "P-009"], d(168), d(167), ["CTL-04035", "CTL-04007"]),
  incident("INC-008", "Credential Stuffing Attack", "Credential stuffing attack using leaked credential database attempted against customer login. 23 accounts showed successful authentication; all had MFA and no unauthorized access occurred.", "sev2", "resolved", ["Customer Portal", "Okta"], "P-001", ["P-009", "P-005"], d(154), d(153), ["CTL-04001", "CTL-04013"]),
  incident("INC-009", "API Rate Limit Circumvention", "Customer discovered technique to circumvent API rate limits by rotating IP addresses. No data breach, but abuse risk identified.", "sev3", "closed", ["Customer API"], "P-004", ["P-004"], d(140), d(138), ["CTL-04086", "CTL-04032"]),
  incident("INC-010", "SSL Certificate Near-Expiry Alert", "Automated monitoring detected wildcard SSL certificate expiring in 5 days. Manual renewal completed before expiration.", "sev3", "closed", ["Production Web"], "P-003", ["P-003"], d(126), d(125), ["CTL-04033"]),
  incident("INC-011", "Insider Data Access Concern", "Manager reported concern about former contractor potentially having retained access after offboarding. Investigation confirmed access properly revoked per offboarding records.", "sev3", "closed", ["Identity Platform", "SaaS Applications"], "P-001", ["P-005", "P-002"], d(112), d(111), ["CTL-04036", "CTL-04003"]),
  incident("INC-012", "Dependency Vulnerability - Critical", "CVE published for critical vulnerability in authentication library used in production. Emergency patch deployed within 4 hours.", "sev1", "closed", ["Production API", "Authentication Service"], "P-001", ["P-011", "P-004", "P-003"], d(98), d(98), ["CTL-04024", "CTL-04051"]),
  incident("INC-013", "Suspicious Login from New Geography", "Executive account login detected from Southeast Asia during normal business hours for US-based employee. Confirmed legitimate travel after contacting user.", "sev4", "closed", ["Okta", "Email"], "P-009", ["P-009"], d(84), d(84), ["CTL-04012", "CTL-04001"]),
  incident("INC-014", "Misconfigured Security Group", "Cloud security scanner detected overly permissive security group rule allowing inbound access from 0.0.0.0/0 on non-standard port. Rule removed within 1 hour.", "sev3", "closed", ["AWS EC2", "Network"], "P-003", ["P-003"], d(70), d(69), ["CTL-04034", "CTL-04035"]),
  incident("INC-015", "Phishing Email Bypass", "Spear phishing email bypassed email security gateway filters due to novel obfuscation technique. No users clicked links. Rules updated.", "sev3", "resolved", ["Email", "Okta"], "P-009", ["P-009", "P-005"], d(56), d(55), ["CTL-04055", "CTL-04005"]),
  incident("INC-016", "Customer Report: Data Visibility Issue", "Customer reported seeing another customer's data in reporting dashboard. Root cause: caching layer bug. Fixed immediately. Scope limited to aggregated counts, not PII.", "sev2", "closed", ["Customer Dashboard", "Cache Layer"], "P-001", ["P-004", "P-003"], d(42), d(40), ["CTL-04068", "CTL-04041"]),
  incident("INC-017", "Penetration Test Finding - SSRF", "During authorized penetration test, SSRF vulnerability found allowing access to EC2 instance metadata service. Patched during test engagement.", "sev2", "closed", ["Production API"], "P-009", ["P-011", "P-004"], d(35), d(33), ["CTL-04018", "CTL-04021"]),
  incident("INC-018", "DDoS Attempt on Marketing Site", "Low-level DDoS attack targeting marketing website. CDN absorbs traffic. Legitimate users unaffected. Lasted 3 hours.", "sev4", "closed", ["Marketing Website", "CDN"], "P-003", ["P-003"], d(28), d(27), ["CTL-04119"]),
  incident("INC-019", "Secret Committed to Public Repository", "Developer accidentally committed AWS access key to public GitHub repository. Key detected by GitHub secret scanning within 60 seconds. Key immediately revoked.", "sev2", "resolved", ["GitHub", "AWS IAM"], "P-001", ["P-011", "P-003"], d(21), d(20), ["CTL-04025", "CTL-04058"]),
  incident("INC-020", "Unauthorized OAuth App Installation", "Employee installed unauthorized OAuth application with excessive permissions to Slack workspace. App removed. No data confirmed exfiltrated.", "sev3", "closed", ["Slack"], "P-009", ["P-009", "P-005"], d(18), d(17), ["CTL-04030", "CTL-04003"]),
  incident("INC-021", "Expired Certificate on Internal Service", "Internal monitoring service SSL certificate expired causing monitoring gaps for 2 hours.", "sev4", "closed", ["Internal Monitoring"], "P-003", ["P-003"], d(14), d(14), ["CTL-04033"]),
  incident("INC-022", "Failed Login Spike - Password Spraying", "SIEM detected spike in failed authentication attempts across 200 accounts - pattern consistent with password spraying. Attack unsuccessful due to MFA requirement.", "sev2", "resolved", ["Okta", "Email"], "P-001", ["P-009"], d(10), d(9), ["CTL-04001", "CTL-04012", "CTL-04022"]),
  incident("INC-023", "Cloud Storage Ransomware Simulation", "Threat intelligence indicated ransomware group targeting similar organizations. Proactive simulation run to test detection and response capabilities. No actual attack.", "sev3", "closed", ["AWS S3", "AWS EC2"], "P-001", ["P-009", "P-003"], d(7), d(6), ["CTL-04019", "CTL-04020"]),
  incident("INC-024", "Access Control Bypass in Admin API", "Internal security review identified authorization check missing in one admin API endpoint. Fixed before external discovery.", "sev2", "investigating", ["Admin API"], "P-004", ["P-004", "P-009"], d(3), null, ["CTL-04002", "CTL-04032"]),
  incident("INC-025", "Anomalous Data Export Detected", "DLP system flagged large export of customer records by internal user. Under investigation to determine if authorized business activity.", "sev2", "open", ["CRM", "DLP System"], "P-001", ["P-009", "P-002"], d(1), null, ["CTL-04052", "CTL-04081"]),
];
