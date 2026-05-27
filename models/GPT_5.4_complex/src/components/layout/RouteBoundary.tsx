import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface Props {
  title: string;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class RouteBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {}

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-shell">
          <Card className="max-w-2xl">
            <div className="mb-2 text-lg font-semibold">{this.props.title} could not render</div>
            <p className="mb-4 text-sm text-[var(--text-secondary)]">
              Reload the route or navigate to a different area while the issue is investigated.
            </p>
            <Button onClick={() => window.location.reload()}>Reload route</Button>
          </Card>
        </div>
      );
    }
    return this.props.children;
  }
}
