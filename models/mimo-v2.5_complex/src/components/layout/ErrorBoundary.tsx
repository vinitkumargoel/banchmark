import { Component, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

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

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertTriangle className="h-10 w-10 text-[var(--warning-fg)] mb-4" />
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-2">
            {this.props.routeName ? `Error loading ${this.props.routeName}` : 'Something went wrong'}
          </h2>
          <p className="text-[13px] text-[var(--text-secondary)] max-w-md mb-4">
            {this.state.error?.message || 'An unexpected error occurred while loading this page.'}
          </p>
          <Button variant="secondary" onClick={this.handleRetry}>
            <RefreshCw className="h-4 w-4 mr-1.5" />
            Try again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
