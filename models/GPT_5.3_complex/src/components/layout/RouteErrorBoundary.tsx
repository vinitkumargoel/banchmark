import { AlertTriangle } from "lucide-react";
import { Button } from "../ui";

interface RouteErrorBoundaryProps {
  routeName: string;
  onReset?: () => void;
}

export function RouteErrorBoundary({ routeName, onReset }: RouteErrorBoundaryProps) {
  return (
    <div className="card mx-auto max-w-lg text-center">
      <AlertTriangle className="mx-auto mb-2 h-8 w-8 text-[var(--danger-fg)]" />
      <h2 className="text-lg font-semibold">{routeName} failed to render</h2>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">This route hit an unexpected error. Reload or return to the workspace.</p>
      <Button className="mt-4" onClick={onReset}>
        Retry
      </Button>
    </div>
  );
}
