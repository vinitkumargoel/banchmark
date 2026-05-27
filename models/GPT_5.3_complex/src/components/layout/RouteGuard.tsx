import { Component, type ErrorInfo, type ReactNode } from "react";
import { RouteErrorBoundary } from "./RouteErrorBoundary";

interface RouteGuardProps {
  name: string;
  children: ReactNode;
}

interface RouteGuardState {
  hasError: boolean;
}

export class RouteGuard extends Component<RouteGuardProps, RouteGuardState> {
  state: RouteGuardState = { hasError: false };

  static getDerivedStateFromError(): RouteGuardState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {}

  render() {
    if (this.state.hasError) {
      return <RouteErrorBoundary routeName={this.props.name} onReset={() => this.setState({ hasError: false })} />;
    }
    return (
      <>
        {this.props.children}
        {import.meta.env.DEV ? (
          <button
            type="button"
            className="sr-only"
            onClick={() => {
              throw new Error(`Route test error: ${this.props.name}`);
            }}
          >
            throw-route-error-{this.props.name}
          </button>
        ) : null}
      </>
    );
  }
}
