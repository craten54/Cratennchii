import React from "react";
import Link from "next/link";

export type PageAccent = "emerald" | "cyan" | "amber";

const ACCENT_CLASSES: Record<PageAccent, { homeHover: string; label: string }> = {
  emerald: {
    homeHover: "hover:text-emerald-400",
    label: "text-emerald-400",
  },
  cyan: {
    homeHover: "hover:text-cyan-400",
    label: "text-cyan-400",
  },
  amber: {
    homeHover: "hover:text-amber-400",
    label: "text-amber-400",
  },
};

interface PageShellProps {
  /** Uppercased breadcrumb label for the current page. */
  label: string;
  /** Accent color used for the breadcrumb link hover and current label. */
  accent: PageAccent;
  children: React.ReactNode;
}

/**
 * Shared page scaffold for sub-routes: a centered container with a
 * "// HOME / LABEL" breadcrumb followed by the page content.
 */
export default function PageShell({ label, accent, children }: PageShellProps) {
  const accentClasses = ACCENT_CLASSES[accent];
  return (
    <main className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:py-20 flex flex-col gap-8">
      <nav className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
        <Link href="/" className={`${accentClasses.homeHover} transition-colors uppercase`}>
          {"// HOME"}
        </Link>
        <span className="text-zinc-700">/</span>
        <span className={`${accentClasses.label} uppercase`}>{label}</span>
      </nav>

      {children}
    </main>
  );
}
