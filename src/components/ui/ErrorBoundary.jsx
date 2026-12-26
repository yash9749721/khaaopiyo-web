import { Component } from 'react';
import { AlertCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';

/**
 * Top-level React Error Boundary to prevent blank-screen crashes on unexpected runtime errors.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message:
        error instanceof Error && error.message
          ? error.message
          : 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-ivory-cream text-espresso-brown flex items-center justify-center p-lg">
        <div className="max-w-md w-full bg-pure-white border border-warm-oat-border rounded-lg p-xl flex flex-col items-center text-center gap-md">
          <BrandLogo size="lg" stacked />
          <div className="flex items-center gap-xs text-terracotta-hover font-body text-label-lg">
            <AlertCircle className="w-5 h-5" aria-hidden="true" />
            <span>Something went wrong</span>
          </div>
          <p className="font-body text-body-md text-cocoa-gray">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-xl py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }
}
