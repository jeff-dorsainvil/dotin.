import React from "react";

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="p-4 text-center">
            <h2 className="text-lg font-semibold text-text-primary">
              Something went wrong
            </h2>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-primary hover:text-primary/80"
            >
              Try again
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
