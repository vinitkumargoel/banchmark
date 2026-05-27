import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error) {
    console.error('Route error', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded border border-[var(--danger-fg)] bg-[var(--danger-bg)] p-4">
          <h2 className="font-semibold">Route failed to render</h2>
          <p className="text-sm">{this.state.message}</p>
          <button onClick={() => this.setState({ hasError: false, message: '' })}>Retry</button>
          <button onClick={() => alert('Test error from dev only')}>Debug test error</button>
        </div>
      );
    }
    return this.props.children;
  }
}
