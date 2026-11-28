import { AlertCircle, Loader2, RotateCw } from "lucide-react";
import {
  TICKET_STATUSES,
  type FailedSave,
  type PendingSave,
  type Ticket,
  type TicketStatus,
} from "../types/ticket";
import { StatusBadge } from "./StatusBadge";

interface TicketRowProps {
  ticket: Ticket;
  variant: "table" | "card";
  pendingSave: PendingSave | null;
  failedSave: FailedSave | null;
  onStatusChange: (ticketId: number, newStatus: TicketStatus) => void;
  onRetry: () => void;
}

export function TicketRow({
  ticket,
  variant,
  pendingSave,
  failedSave,
  onStatusChange,
  onRetry,
}: TicketRowProps) {
  const isAnySavePending = pendingSave !== null;
  const isThisTicketSaving = pendingSave?.ticketId === ticket.id;
  const ticketError =
    failedSave?.ticketId === ticket.id ? failedSave : null;
  const selectId = `ticket-status-${variant}-${ticket.id}`;

  const statusControls = (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <label htmlFor={selectId} className="sr-only">
          Update status for ticket #{ticket.id}: {ticket.title}
        </label>
        <select
          id={selectId}
          value={ticket.status}
          disabled={isAnySavePending}
          aria-busy={isThisTicketSaving}
          onChange={(event) =>
            onStatusChange(ticket.id, event.target.value as TicketStatus)
          }
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 shadow-xs transition-colors hover:border-slate-400 focus-visible:border-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
        >
          {TICKET_STATUSES.map((statusOption) => (
            <option key={statusOption} value={statusOption}>
              {statusOption}
            </option>
          ))}
        </select>

        {isThisTicketSaving && (
          <span
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600"
          >
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            Saving...
          </span>
        )}
      </div>

      {ticketError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800"
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <AlertCircle
              className="h-3.5 w-3.5 shrink-0 text-rose-600"
              aria-hidden="true"
            />
            {ticketError.errorMessage}
          </span>
          <button
            type="button"
            disabled={isAnySavePending}
            onClick={onRetry}
            className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 text-xs font-medium text-white shadow-xs transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}
    </div>
  );

  if (variant === "card") {
    return (
      <li className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-xs font-semibold text-slate-500">
              #{ticket.id}
            </span>
            <h3 className="mt-0.5 text-sm font-medium text-slate-900">
              {ticket.title}
            </h3>
          </div>
          <div className="shrink-0">
            <StatusBadge status={ticket.status} />
          </div>
        </div>
        <div className="pt-1">{statusControls}</div>
      </li>
    );
  }

  return (
    <tr className="transition-colors hover:bg-slate-50/70">
      <td className="whitespace-nowrap px-6 py-4 align-top text-sm font-semibold text-slate-600">
        #{ticket.id}
      </td>
      <td className="px-6 py-4 align-top text-sm font-medium text-slate-900">
        {ticket.title}
      </td>
      <td className="whitespace-nowrap px-6 py-4 align-top">
        <StatusBadge status={ticket.status} />
      </td>
      <td className="px-6 py-4 align-top">{statusControls}</td>
    </tr>
  );
}
