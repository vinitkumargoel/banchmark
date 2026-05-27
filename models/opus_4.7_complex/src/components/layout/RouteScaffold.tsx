// file: src/components/layout/RouteScaffold.tsx
import { Suspense, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { ErrorBoundary } from "./ErrorBoundary";
import { PageSkeleton } from "./PageSkeleton";

/** Dev-only: throws when `?boom` is present, to verify the route boundary. */
function BoomTrigger() {
  const { search } = useLocation();
  if (import.meta.env.DEV && new URLSearchParams(search).has("boom")) {
    throw new Error("Dev-triggered route error (remove ?boom to recover)");
  }
  return null;
}

/** Per-route wrapper: error boundary + lazy Suspense skeleton. */
export function RouteScaffold({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ErrorBoundary name={name}>
      <BoomTrigger />
      <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
    </ErrorBoundary>
  );
}
