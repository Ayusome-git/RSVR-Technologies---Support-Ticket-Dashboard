import { useCallback, useEffect, useRef, useState } from "react";
import { getTickets, updateTicketStatus } from "../services/ticketApi";
import type {
  FailedSave,
  PendingSave,
  Ticket,
  TicketFilter,
  TicketStatus,
} from "../types/ticket";

export interface TicketStatsData {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}

export interface SaveResult {
  succeeded: boolean;
  removedFromFilter: boolean;
}

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<TicketFilter>("All");
  const [pendingSave, setPendingSave] = useState<PendingSave | null>(null);
  const [failedSave, setFailedSave] = useState<FailedSave | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const requestIdRef = useRef(0);
  const successTimerRef = useRef<number | null>(null);

  const clearSuccessTimer = useCallback(() => {
    if (successTimerRef.current !== null) {
      window.clearTimeout(successTimerRef.current);
      successTimerRef.current = null;
    }
  }, []);

  const showSuccessMessage = useCallback(
    (message: string) => {
      clearSuccessTimer();
      setSuccessMessage(message);
      successTimerRef.current = window.setTimeout(() => {
        setSuccessMessage(null);
        successTimerRef.current = null;
      }, 4000);
    },
    [clearSuccessTimer],
  );

  const loadTickets = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const data = await getTickets();
      setTickets(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load support tickets. Please try again.";
      setFetchError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTickets();
    return () => {
      clearSuccessTimer();
    };
  }, [loadTickets, clearSuccessTimer]);

  const executeSave = useCallback(
    async (
      ticketId: number,
      targetStatus: TicketStatus,
      currentFilter: TicketFilter,
    ): Promise<SaveResult> => {
      const currentRequestId = ++requestIdRef.current;
      clearSuccessTimer();
      setSuccessMessage(null);
      setPendingSave({ ticketId, targetStatus });

      try {
        const updatedTicket = await updateTicketStatus(ticketId, targetStatus);

        if (currentRequestId !== requestIdRef.current) {
          return { succeeded: false, removedFromFilter: false };
        }

        setTickets((prev) =>
          prev.map((ticket) =>
            ticket.id === updatedTicket.id ? updatedTicket : ticket,
          ),
        );

        setFailedSave((prev) =>
          prev?.ticketId === updatedTicket.id ? null : prev,
        );

        showSuccessMessage(
          `Ticket #${updatedTicket.id} status updated to ${updatedTicket.status}.`,
        );

        const removedFromFilter =
          currentFilter !== "All" && updatedTicket.status !== currentFilter;

        return { succeeded: true, removedFromFilter };
      } catch (err) {
        if (currentRequestId !== requestIdRef.current) {
          return { succeeded: false, removedFromFilter: false };
        }

        const errorMessage =
          err instanceof Error
            ? err.message
            : `Failed to update status to ${targetStatus}. Please try again.`;

        setFailedSave({
          ticketId,
          targetStatus,
          errorMessage,
        });

        return { succeeded: false, removedFromFilter: false };
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setPendingSave(null);
        }
      }
    },
    [clearSuccessTimer, showSuccessMessage],
  );

  const updateStatus = useCallback(
    async (
      ticketId: number,
      targetStatus: TicketStatus,
    ): Promise<SaveResult> => {
      if (pendingSave !== null) {
        return { succeeded: false, removedFromFilter: false };
      }

      const existingTicket = tickets.find((t) => t.id === ticketId);
      if (!existingTicket || existingTicket.status === targetStatus) {
        return { succeeded: false, removedFromFilter: false };
      }

      if (failedSave?.ticketId === ticketId) {
        setFailedSave(null);
      }

      return executeSave(ticketId, targetStatus, activeFilter);
    },
    [activeFilter, executeSave, failedSave, pendingSave, tickets],
  );

  const retryFailedSave = useCallback(async (): Promise<SaveResult> => {
    if (pendingSave !== null || failedSave === null) {
      return { succeeded: false, removedFromFilter: false };
    }

    const { ticketId, targetStatus } = failedSave;
    const existingTicket = tickets.find((t) => t.id === ticketId);
    if (!existingTicket || existingTicket.status === targetStatus) {
      setFailedSave(null);
      return { succeeded: false, removedFromFilter: false };
    }

    return executeSave(ticketId, targetStatus, activeFilter);
  }, [activeFilter, executeSave, failedSave, pendingSave, tickets]);

  const filteredTickets =
    activeFilter === "All"
      ? tickets
      : tickets.filter((ticket) => ticket.status === activeFilter);

  const stats: TicketStatsData = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "Open").length,
    inProgress: tickets.filter((t) => t.status === "In progress").length,
    resolved: tickets.filter((t) => t.status === "Resolved").length,
  };

  return {
    tickets,
    filteredTickets,
    stats,
    isLoading,
    fetchError,
    activeFilter,
    setActiveFilter,
    pendingSave,
    failedSave,
    successMessage,
    loadTickets,
    updateStatus,
    retryFailedSave,
  };
}
