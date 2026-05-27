import { Component, type ErrorInfo, type ReactNode } from "react";
import { Card } from "../ui";

type Props = { children: ReactNode; label: string };
type State = { error: string };

export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { error: "" };

  static getDerivedStateFromError(error: unknown): State {
    return { error: error instanceof Error ? error.message : "Unknown route failure" };
  }

  componentDidCatch(error: unknown, info: ErrorInfo): void {
    void error;
    void info;
  }

  render() {
    if (this.state.error) {
      return (
        <Card>
          <h1 className="page-title">{this.props.label} could not render</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{this.state.error}</p>
        </Card>
      );
    }
    return this.props.children;
  }
}
