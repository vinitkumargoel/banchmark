import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "../ui/Button";
import { AlertTriangle } from "lucide-react";

interface Props {
  children: ReactNode;
  routeName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`Error in ${this.props.routeName ?? "unknown route"}:`, error, errorInfo);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-[var(--danger-bg)] flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-[var(--danger-fg)]" />
          </div>
          <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
            Something went wrong in {this.props.routeName ?? "this page"}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mb-4 max-w-md">
            {this.state.error?.message ?? "An unexpected error occurred."}
          </p>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                this.setState({ hasError: false, error: null });
              }}
            >
              Try again
            </Button>
            <Button
              variant="ghost"
              onClick={() => window.location.reload()}
            >
              Reload page
            </Button>
          </div>
          {import.meta.env.DEV && (
            <button
              className="mt-8 px-2 py-1 text-xs text-[var(--text-tertiary)] border border-dashed border-[var(--border)] rounded"
              onClick={() => {
                throw new Error("Test error from dev button");
              }}
            >
              Throw test error
            </button>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
