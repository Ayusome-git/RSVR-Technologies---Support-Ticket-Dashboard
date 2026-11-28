import type {
  FailedSave,
  PendingSave,
  Ticket,
  TicketStatus,
} from "../types/ticket";
import { TicketRow } from "./TicketRow";

interface TicketListProps {
  tickets: Ticket[];
  pendingSave: PendingSave | null;
  failedSave: FailedSave | null;
  onStatusChange: (ticketId: number, newStatus: TicketStatus) => void;
  onRetry: () => void;
}

export function TicketList({
  tickets,
  pendingSave,
  failedSave,
  onStatusChange,
  onRetry,
}: TicketListProps) {
  return (
    <>
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th scope="col" className="px-6 py-3">
                Ticket ID
              </th>
              <th scope="col" className="px-6 py-3">
                Title
              </th>
              <th scope="col" className="px-6 py-3">
                Status
              </th>
              <th scope="col" className="px-6 py-3">
                Update Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {tickets.map((ticket) => (
              <TicketRow
                key={ticket.id}
                ticket={ticket}
                variant="table"
                pendingSave={pendingSave}
                failedSave={failedSave}
                onStatusChange={onStatusChange}
                onRetry={onRetry}
              />
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-slate-200 md:hidden">
        {tickets.map((ticket) => (
          <TicketRow
            key={ticket.id}
            ticket={ticket}
            variant="card"
            pendingSave={pendingSave}
            failedSave={failedSave}
            onStatusChange={onStatusChange}
            onRetry={onRetry}
          />
        ))}
      </ul>
    </>
  );
}
