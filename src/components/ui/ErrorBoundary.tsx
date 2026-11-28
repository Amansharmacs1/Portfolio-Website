import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Layers, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  scope?: string;
  fallbackActionLabel?: string;
  onFallbackAction?: () => void;
  onQuickView?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Isolates runtime or WebGL/chunk failures inside a single feature or 3D scene
 * so the rest of the portfolio stays interactive.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[ErrorBoundary${this.props.scope ? `:${this.props.scope}` : ''}]`, error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onFallbackAction?.();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="w-full h-full min-h-[220px] flex items-center justify-center p-6 bg-[#e8edf3] text-[#172030]"
      >
        <div className="max-w-md w-full rounded-2xl bg-white border border-slate-200 shadow-lg p-6 text-center">
          <div className="w-11 h-11 mx-auto mb-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
            {this.props.scope
              ? `Unable to load ${this.props.scope}`
              : 'Something went wrong'}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
            {this.state.errorMessage}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#172030] hover:bg-[#0f172a] text-white text-xs font-semibold transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {this.props.fallbackActionLabel ?? 'Retry'}
            </button>
            {this.props.onQuickView && (
              <button
                type="button"
                onClick={this.props.onQuickView}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0f766e] text-xs font-semibold transition cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                Open Quick View
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}
