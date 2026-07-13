"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#e4e4e7",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          padding: "1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "32rem",
            width: "100%",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            borderRadius: "2px",
            padding: "1.5rem",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#ef4444",
            }}
          >
            FATAL // APPLICATION_CRASH
          </span>
          <h2 style={{ marginTop: "1rem", fontSize: "0.875rem" }}>
            The application encountered a fatal error.
          </h2>
          <p style={{ marginTop: "0.5rem", fontSize: "0.75rem", color: "#a1a1aa" }}>
            {error.message || "An unexpected error occurred."}
          </p>
          {error.digest && (
            <p style={{ marginTop: "0.5rem", fontSize: "10px", color: "#71717a" }}>
              REF: {error.digest}
            </p>
          )}
          <button
            onClick={() => reset()}
            style={{
              marginTop: "1.25rem",
              background: "#10b981",
              color: "#000",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              border: "none",
              padding: "0.625rem 1rem",
              cursor: "pointer",
            }}
          >
            RELOAD_APPLICATION
          </button>
        </div>
      </body>
    </html>
  );
}
