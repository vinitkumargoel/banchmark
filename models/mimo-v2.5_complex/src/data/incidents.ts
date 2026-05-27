import type { Incident, IncidentSeverity, IncidentState } from '../types';

interface IncidentDef {
  title: string;
  severity: IncidentSeverity;
  state: IncidentState;
  ownerId: string;
  daysAgo: number;
  mitigatedDaysAgo?: number;
  resolvedDaysAgo?: number;
  closedDaysAgo?: number;
  description: string;
  postMortem?: string;
  timeToMitigate?: number;
  timeToResolve?: number;
}

const incidentDefs: IncidentDef[] = [
  { title: 'Brief degradation in API auth path', severity: 'sev2', state: 'resolved', ownerId: 'p15', daysAgo: 180, mitigatedDaysAgo: 179, resolvedDaysAgo: 178, closedDaysAgo: 175, description: 'Authentication endpoint experienced increased latency for approximately 45 minutes.', postMortem: 'Root cause was a misconfigured load balancer rule deployed during maintenance window.', timeToMitigate: 45, timeToResolve: 120 },
  { title: 'Unauthorized read on staging bucket', severity: 'sev1', state: 'closed', ownerId: 'p1', daysAgo: 170, mitigatedDaysAgo: 169, resolvedDaysAgo: 165, closedDaysAgo: 160, description: 'Routine review discovered unauthorized read access to staging S3 bucket from external IP.', postMortem: 'Bucket policy was inadvertently modified during a Terraform apply. Implemented policy-as-code guardrails.', timeToMitigate: 60, timeToResolve: 4320 },
  { title: 'Vendor outage affecting customer notifications', severity: 'sev2', state: 'closed', ownerId: 'p3', daysAgo: 150, mitigatedDaysAgo: 149, resolvedDaysAgo: 148, closedDaysAgo: 145, description: 'Third-party email delivery vendor experienced a multi-hour outage affecting notification delivery.', postMortem: 'Implemented fallback email provider and degraded-mode notification queue.', timeToMitigate: 120, timeToResolve: 480 },
  { title: 'Suspicious login patterns detected', severity: 'sev2', state: 'closed', ownerId: 'p8', daysAgo: 140, mitigatedDaysAgo: 139, resolvedDaysAgo: 137, closedDaysAgo: 135, description: 'SIEM detected unusual login patterns suggesting potential credential compromise.', postMortem: 'Credential stuffing attack blocked by rate limiting. Forced password reset for affected accounts.', timeToMitigate: 30, timeToResolve: 2880 },
  { title: 'Database connection pool exhaustion', severity: 'sev3', state: 'closed', ownerId: 'p3', daysAgo: 130, mitigatedDaysAgo: 130, resolvedDaysAgo: 129, closedDaysAgo: 127, description: 'Production database connection pool reached capacity during peak usage.', postMortem: 'Implemented connection pooling optimization and increased pool limits.', timeToMitigate: 15, timeToResolve: 240 },
  { title: 'SSL certificate expiration near-miss', severity: 'sev3', state: 'closed', ownerId: 'p5', daysAgo: 120, mitigatedDaysAgo: 119, resolvedDaysAgo: 119, closedDaysAgo: 118, description: 'Production SSL certificate was discovered 3 days before expiration.', postMortem: 'Implemented automated certificate monitoring and renewal.', timeToMitigate: 120, timeToResolve: 240 },
  { title: 'Privileged access misuse flagged', severity: 'sev1', state: 'closed', ownerId: 'p1', daysAgo: 110, mitigatedDaysAgo: 109, resolvedDaysAgo: 107, closedDaysAgo: 105, description: 'UEBA flagged unusual privileged access pattern from a senior engineer.', postMortem: 'Investigation confirmed authorized emergency access. Updated access procedures for emergency scenarios.', timeToMitigate: 30, timeToResolve: 4320 },
  { title: 'API rate limiting bypass discovered', severity: 'sev2', state: 'closed', ownerId: 'p8', daysAgo: 100, mitigatedDaysAgo: 99, resolvedDaysAgo: 98, closedDaysAgo: 95, description: 'Security researcher reported ability to bypass API rate limiting via header manipulation.', postMortem: 'Patched rate limiting middleware. Launched bug bounty program.', timeToMitigate: 60, timeToResolve: 480 },
  { title: 'Data pipeline producing stale data', severity: 'sev3', state: 'closed', ownerId: 'p3', daysAgo: 90, mitigatedDaysAgo: 89, resolvedDaysAgo: 89, closedDaysAgo: 87, description: 'Analytics data pipeline stopped processing, causing dashboard data to be 6 hours stale.', postMortem: 'Implemented pipeline health checks and stale data alerting.', timeToMitigate: 30, timeToResolve: 180 },
  { title: 'Phishing campaign targeting employees', severity: 'sev2', state: 'closed', ownerId: 'p15', daysAgo: 80, mitigatedDaysAgo: 79, resolvedDaysAgo: 78, closedDaysAgo: 75, description: 'Targeted phishing campaign impersonating IT department.', postMortem: 'Enhanced email filtering rules and conducted targeted security awareness training.', timeToMitigate: 45, timeToResolve: 1440 },
  { title: 'Container escape vulnerability in staging', severity: 'sev1', state: 'closed', ownerId: 'p9', daysAgo: 70, mitigatedDaysAgo: 69, resolvedDaysAgo: 67, closedDaysAgo: 65, description: 'Critical container escape vulnerability discovered in staging Kubernetes cluster.', postMortem: 'Patched container runtime. Implemented image scanning in CI/CD.', timeToMitigate: 60, timeToResolve: 2880 },
  { title: 'Customer data export timeout errors', severity: 'sev3', state: 'closed', ownerId: 'p4', daysAgo: 60, mitigatedDaysAgo: 59, resolvedDaysAgo: 58, closedDaysAgo: 55, description: 'Large customer data exports timing out for enterprise accounts.', postMortem: 'Implemented async export with background processing and email notification.', timeToMitigate: 120, timeToResolve: 4320 },
  { title: 'Failed login lockout cascade', severity: 'sev3', state: 'closed', ownerId: 'p5', daysAgo: 50, mitigatedDaysAgo: 49, resolvedDaysAgo: 49, closedDaysAgo: 47, description: 'Automated lockout triggered for 200+ accounts due to bot activity.', postMortem: 'Implemented progressive lockout and CAPTCHA before account lockout.', timeToMitigate: 30, timeToResolve: 240 },
  { title: 'DNS resolution failures in EU region', severity: 'sev2', state: 'closed', ownerId: 'p13', daysAgo: 45, mitigatedDaysAgo: 44, resolvedDaysAgo: 43, closedDaysAgo: 40, description: 'Intermittent DNS resolution failures for EU-based customers.', postMortem: 'Provider DNS outage. Implemented DNS failover to secondary provider.', timeToMitigate: 60, timeToResolve: 1440 },
  { title: 'Misconfigured CORS headers exposed', severity: 'sev2', state: 'closed', ownerId: 'p8', daysAgo: 40, mitigatedDaysAgo: 39, resolvedDaysAgo: 39, closedDaysAgo: 37, description: 'Overly permissive CORS headers discovered allowing cross-origin API access.', postMortem: 'Tightened CORS policy. Added CORS configuration to security scanning.', timeToMitigate: 20, timeToResolve: 120 },
  { title: 'Internal secrets leaked in public repo', severity: 'sev1', state: 'closed', ownerId: 'p1', daysAgo: 35, mitigatedDaysAgo: 34, resolvedDaysAgo: 33, closedDaysAgo: 30, description: 'API keys found committed to a public GitHub repository.', postMortem: 'Rotated all exposed secrets. Implemented secret scanning and pre-commit hooks.', timeToMitigate: 30, timeToResolve: 2880 },
  { title: 'VPN gateway overload', severity: 'sev3', state: 'resolved', ownerId: 'p5', daysAgo: 28, mitigatedDaysAgo: 27, resolvedDaysAgo: 26, description: 'VPN gateway hit capacity limits during remote work surge.', timeToMitigate: 45, timeToResolve: 480 },
  { title: 'Web application DDoS attempt', severity: 'sev2', state: 'resolved', ownerId: 'p8', daysAgo: 25, mitigatedDaysAgo: 24, resolvedDaysAgo: 23, description: 'Coordinated DDoS attack targeting login endpoint.', timeToMitigate: 15, timeToResolve: 360 },
  { title: 'Third-party library CVE disclosed', severity: 'sev2', state: 'mitigated', ownerId: 'p4', daysAgo: 20, mitigatedDaysAgo: 19, description: 'Critical CVE disclosed in a widely-used JavaScript dependency.', timeToMitigate: 120 },
  { title: 'Employee laptop theft reported', severity: 'sev3', state: 'mitigated', ownerId: 'p5', daysAgo: 15, mitigatedDaysAgo: 14, description: 'Company laptop reported stolen from employee vehicle.', timeToMitigate: 60 },
  { title: 'API key exposure in client-side code', severity: 'sev2', state: 'investigating', ownerId: 'p8', daysAgo: 10, description: 'Security scan detected API key embedded in client-side JavaScript bundle.' },
  { title: 'Suspicious database queries detected', severity: 'sev1', state: 'investigating', ownerId: 'p1', daysAgo: 7, description: 'WAF flagged potentially malicious SQL queries from authenticated user.' },
  { title: 'Cloud billing anomaly detected', severity: 'sev3', state: 'open', ownerId: 'p13', daysAgo: 5, description: 'Unexpected 300% increase in cloud compute costs detected.' },
  { title: 'Vendor security incident notification', severity: 'sev2', state: 'open', ownerId: 'p12', daysAgo: 3, description: 'Major vendor notified of data breach potentially affecting shared customers.' },
  { title: 'Ransomware detected on test environment', severity: 'sev1', state: 'open', ownerId: 'p15', daysAgo: 1, description: 'Ransomware detected on isolated test environment. No production impact.' },
];

export const incidents: Incident[] = incidentDefs.map((def, i) => ({
  id: `inc-${String(i + 1).padStart(3, '0')}`,
  title: def.title,
  severity: def.severity,
  state: def.state,
  ownerId: def.ownerId,
  detectedAt: new Date(Date.now() - def.daysAgo * 86400000).toISOString(),
  ...(def.mitigatedDaysAgo ? { mitigatedAt: new Date(Date.now() - def.mitigatedDaysAgo * 86400000).toISOString() } : {}),
  ...(def.resolvedDaysAgo ? { resolvedAt: new Date(Date.now() - def.resolvedDaysAgo * 86400000).toISOString() } : {}),
  ...(def.closedDaysAgo ? { closedAt: new Date(Date.now() - def.closedDaysAgo * 86400000).toISOString() } : {}),
  ...(def.timeToMitigate !== undefined ? { timeToMitigate: def.timeToMitigate } : {}),
  ...(def.timeToResolve !== undefined ? { timeToResolve: def.timeToResolve } : {}),
  description: def.description,
  ...(def.postMortem ? { postMortem: def.postMortem } : {}),
  affectedEntityIds: [],
  activity: [],
  timeline: [],
  createdAt: new Date(Date.now() - def.daysAgo * 86400000).toISOString(),
  updatedAt: new Date(Date.now() - Math.max(1, def.daysAgo - 10) * 86400000).toISOString(),
  createdBy: 'p1',
}));
