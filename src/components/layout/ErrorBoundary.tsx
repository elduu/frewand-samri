import { Component, type ErrorInfo, type ReactNode } from "react";

interface State {
  hasError: boolean;
}

/** Catches render errors in a page so the navbar/footer stay usable. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <h1 className="text-3xl text-sage-deep">This page didn't load</h1>
          <p className="mt-3 text-sage-deep/70">
            Something went wrong. You can try again or head back to the home page.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="mt-6 px-6 py-3 bg-sage-deep text-cream text-[11px] tracking-[0.3em] uppercase hover:bg-gold hover:text-sage-deep transition-colors"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }
}
