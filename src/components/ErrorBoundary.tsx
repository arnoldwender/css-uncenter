import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught UI error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: "100vh",
            background: "#000",
            color: "#00ffff",
            fontFamily: "monospace",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "0.9rem", letterSpacing: "2px", marginBottom: "0.75rem" }}>
            CRITICAL LAYOUT COLLAPSE
          </p>
          <p style={{ fontSize: "0.75rem", color: "#b3ffff", marginBottom: "1.25rem", maxWidth: "400px" }}>
            You un-centered things so aggressively that even the app crashed.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            style={{
              background: "transparent",
              border: "1px solid #00ffff",
              color: "#00ffff",
              fontFamily: "monospace",
              padding: "0.5rem 1.25rem",
              cursor: "pointer",
              letterSpacing: "2px",
            }}
          >
            RESTORE UI
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
