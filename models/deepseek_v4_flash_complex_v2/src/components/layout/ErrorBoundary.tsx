/* file: src/components/layout/ErrorBoundary.tsx */

import { Component, type ReactNode, type ErrorInfo } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button.tsx';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <AlertTriangle size={40} className="text-[var(--danger-fg)] mb-4" />
          <h2 className="text-[16px] font-semibold text-[var(--text-primary)] mb-2">Something went wrong</h2>
          <p className="text-[13px] text-[var(--text-tertiary)] max-w-md text-center mb-4">
            {this.state.error?.message ?? 'An unexpected error occurred.'}
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              this.setState({ hasError: false, error: undefined });
              window.location.reload();
            }}
          >
            <RefreshCw size={14} />
            Reload page
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}