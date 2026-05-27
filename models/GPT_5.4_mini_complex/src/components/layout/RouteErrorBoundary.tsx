import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button, Card } from "@/components/ui";

export class RouteErrorBoundary extends Component<{ children: ReactNode; routeName: string }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    void error;
    void info;
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return <div className="p-6"><Card className="p-6"><div className="text-lg font-semibold">Route error in {this.props.routeName}</div><p className="mt-2 text-sm text-[var(--text-secondary)]">A test error was thrown in this route boundary. Refresh the page or return to the previous route.</p><Button className="mt-4" onClick={() => this.setState({ hasError: false })}>Try again</Button></Card></div>;
    }
    return this.props.children;
  }
}
