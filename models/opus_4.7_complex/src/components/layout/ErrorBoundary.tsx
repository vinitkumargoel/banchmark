// file: src/components/layout/ErrorBoundary.tsx
import { Component, type ErrorInfo, type ReactNode } from "react";
import { TriangleAlert, RotateCcw } from "lucide-react";

interface Props {
  name: string;
  children: ReactNode;
}
interface State {
  error: Error | null;
}

/** Per-route error boundary with a useful, context-specific fallback. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Surface for debugging without crashing the rest of the app.
    if (import.meta.env.DEV) console.warn(`[${this.props.name}] route error:`, error.message, info.componentStack);
  }

  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-danger-soft text-danger">
          <TriangleAlert className="size-6" aria-hidden />
        </span>
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-primary">The {this.props.name} view hit an error</h2>
          <p className="mx-auto max-w-md text-[13px] text-secondary">
            This section failed to render. The rest of HelixGRC is still available — try reloading just this view, or
            head back to the overview.
          </p>
          <p className="mx-auto max-w-md truncate font-mono text-[11px] text-tertiary">{error.message}</p>
        </div>
        <button
          type="button"
          onClick={() => this.setState({ error: null })}
          className="inline-flex h-8 items-center gap-1.5 rounded-control border border-default bg-surface px-3 text-[13px] font-medium text-primary hover:bg-surface-2"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Reload this view
        </button>
      </div>
    );
  }
}
