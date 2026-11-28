import type { TicketStatus } from "../types/ticket";

interface StatusBadgeProps {
  status: TicketStatus;
}

const STATUS_STYLES: Record<TicketStatus, string> = {
  Open: "bg-amber-50 text-amber-800 ring-amber-600/20",
  "In progress": "bg-blue-50 text-blue-800 ring-blue-600/20",
  Resolved: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
};

const DOT_STYLES: Record<TicketStatus, string> = {
  Open: "bg-amber-500",
  "In progress": "bg-blue-500",
  Resolved: "bg-emerald-500",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[status]}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
