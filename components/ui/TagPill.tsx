import React from "react";

/**
 * Monospace pill used for tech-stack entries and capability tags.
 */
export default function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 text-zinc-600 dark:text-zinc-500 font-mono text-[9px] px-2 py-0.5">
      {children}
    </span>
  );
}
