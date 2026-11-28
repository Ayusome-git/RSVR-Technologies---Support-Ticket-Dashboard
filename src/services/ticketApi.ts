import { TICKET_STATUSES, type Ticket, type TicketStatus } from "../types/ticket";

const FETCH_DELAY_MS = 800;
const UPDATE_DELAY_MS = 600;

const INITIAL_TICKETS: Ticket[] = [
  { id: 101, title: "Invoice PDF fails to download", status: "Open" },
  { id: 102, title: "Update billing contact", status: "In progress" },
  { id: 103, title: "Duplicate confirmation email", status: "Resolved" },
];

let storedTickets: Ticket[] = INITIAL_TICKETS.map((ticket) => ({ ...ticket }));

let hasFailedFirstSave = false;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function isValidStatus(status: string): status is TicketStatus {
  return (TICKET_STATUSES as readonly string[]).includes(status);
}

export async function getTickets(): Promise<Ticket[]> {
  await delay(FETCH_DELAY_MS);
  return storedTickets.map((ticket) => ({ ...ticket }));
}

export async function updateTicketStatus(
  id: number,
  status: TicketStatus,
): Promise<Ticket> {
  await delay(UPDATE_DELAY_MS);

  if (!isValidStatus(status)) {
    throw new Error(`Invalid ticket status: "${status}".`);
  }

  const targetIndex = storedTickets.findIndex((ticket) => ticket.id === id);
  if (targetIndex === -1) {
    throw new Error(`Ticket #${id} was not found.`);
  }

  const currentTicket = storedTickets[targetIndex];

  if (!hasFailedFirstSave && currentTicket.status !== status) {
    hasFailedFirstSave = true;
    throw new Error(
      `Failed to update status to ${status}. Please try again.`,
    );
  }

  const updatedTicket: Ticket = {
    ...currentTicket,
    status,
  };

  storedTickets = storedTickets.map((ticket, index) =>
    index === targetIndex ? updatedTicket : ticket,
  );

  return { ...updatedTicket };
}
