"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route segment error:", error);
  }, [error]);

  return (
    <div className="w-full flex-1 flex items-center justify-center px-6 py-16 relative z-10">
      <div className="w-full max-w-lg border border-red-500/30 bg-white/80 dark:bg-black/80 backdrop-blur-sm rounded-sm shadow-2xl p-6 font-mono">
        <div className="flex items-center gap-2 pb-3 border-b border-red-500/20">
          <span className="size-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] tracking-widest uppercase text-red-500">
            PROCESS_FAULT // UNHANDLED_EXCEPTION
          </span>
        </div>

        <h2 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Something went wrong.
        </h2>
        <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 break-words">
          {error.message || "An unexpected error occurred while rendering this view."}
        </p>
        {error.digest && (
          <p className="mt-2 text-[10px] text-zinc-400 dark:text-zinc-600">
            REF: {error.digest}
          </p>
        )}

        <button
          onClick={() => reset()}
          className="mt-5 bg-emerald-500 hover:bg-emerald-600 text-black text-[11px] font-semibold px-4 py-2.5 tracking-wider transition-all cursor-pointer"
        >
          RETRY_PROCESS
        </button>
      </div>
    </div>
  );
}
