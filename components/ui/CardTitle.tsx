import React from "react";
import StatusBadge from "./StatusBadge";

interface CardTitleProps {
  title: string;
  status?: string;
}

/**
 * Card heading shared by project and capability cards: the title plus an
 * optional status badge.
 */
export default function CardTitle({ title, status }: CardTitleProps) {
  return (
    <h3 className="text-base font-semibold text-zinc-800 dark:text-zinc-200 tracking-tight group-hover:text-zinc-950 dark:group-hover:text-white transition-colors flex items-center gap-1.5 flex-wrap">
      {title}
      {status && <StatusBadge>{status}</StatusBadge>}
    </h3>
  );
}
