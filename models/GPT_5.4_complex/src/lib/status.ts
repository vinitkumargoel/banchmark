export function statusTone(value: string) {
  if (
    ["implemented", "current", "approved", "published", "done", "accepted", "closed", "resolved", "mitigated", "low"].includes(value)
  ) {
    return "success";
  }
  if (["failing", "expired", "critical", "sev1", "blocked"].includes(value)) {
    return "danger";
  }
  if (["needs_review", "expiring_soon", "high", "sev2", "review"].includes(value)) {
    return "warning";
  }
  return "info";
}
