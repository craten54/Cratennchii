import React from "react";

/**
 * Small amber pill used to flag the status of a project or capability
 * (e.g. "onprogress").
 */
export default function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[9px] font-mono uppercase bg-amber-100 dark:bg-yellow-950/60 border border-amber-300 dark:border-yellow-500/20 text-amber-800 dark:text-yellow-400 px-1.5 py-0.5 rounded-sm shrink-0">
      {children}
    </span>
  );
}
