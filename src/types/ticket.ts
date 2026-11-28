export type TicketStatus = "Open" | "In progress" | "Resolved";

export type TicketFilter = "All" | TicketStatus;

export interface Ticket {
  id: number;
  title: string;
  status: TicketStatus;
}

export interface PendingSave {
  ticketId: number;
  targetStatus: TicketStatus;
}

export interface FailedSave {
  ticketId: number;
  targetStatus: TicketStatus;
  errorMessage: string;
}

export const TICKET_STATUSES: TicketStatus[] = [
  "Open",
  "In progress",
  "Resolved",
];

export const TICKET_FILTERS: TicketFilter[] = [
  "All",
  "Open",
  "In progress",
  "Resolved",
];
