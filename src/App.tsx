import { useRef } from "react";
import { AlertCircle, CheckCircle2, RotateCw } from "lucide-react";
import { EmptyState } from "./components/EmptyState";
import { Header } from "./components/Header";
import { LoadingState } from "./components/LoadingState";
import { StatusFilter } from "./components/StatusFilter";
import { TicketList } from "./components/TicketList";
import { TicketStats } from "./components/TicketStats";
import { useTickets } from "./hooks/useTickets";
import type { TicketStatus } from "./types/ticket";

export function App() {
  const {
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
  } = useTickets();

  const activeFilterButtonRef = useRef<HTMLButtonElement | null>(null);
  const emptyStateButtonRef = useRef<HTMLButtonElement | null>(null);

  const restoreFocusIfRemoved = () => {
    window.requestAnimationFrame(() => {
      if (emptyStateButtonRef.current) {
        emptyStateButtonRef.current.focus();
      } else {
        activeFilterButtonRef.current?.focus();
      }
    });
  };

  const handleStatusChange = async (
    ticketId: number,
    newStatus: TicketStatus,
  ) => {
    const result = await updateStatus(ticketId, newStatus);
    if (result.succeeded && result.removedFromFilter) {
      restoreFocusIfRemoved();
    }
  };

  const handleRetry = async () => {
    const result = await retryFailedSave();
    if (result.succeeded && result.removedFromFilter) {
      restoreFocusIfRemoved();
    }
  };

  const isFailedTicketVisible =
    failedSave !== null &&
    filteredTickets.some((ticket) => ticket.id === failedSave.ticketId);

  const showGlobalFailedSaveBanner =
    failedSave !== null && !isFailedTicketVisible && !isLoading && !fetchError;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Support Tickets
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            View, manage, and update customer support tickets.
          </p>
        </div>

        <div className="mb-6">
          <TicketStats stats={stats} />
        </div>

        <section
          aria-labelledby="tickets-section-heading"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
        >
          <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <h2
                id="tickets-section-heading"
                className="text-base font-semibold text-slate-900"
              >
                All Tickets
              </h2>
              {!isLoading && !fetchError && (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  {filteredTickets.length}
                </span>
              )}
            </div>

            <StatusFilter
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              activeFilterButtonRef={activeFilterButtonRef}
            />
          </div>

          {successMessage && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 border-b border-emerald-200 bg-emerald-50 px-6 py-3 text-xs font-medium text-emerald-800"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <span>{successMessage}</span>
            </div>
          )}

          {showGlobalFailedSaveBanner && failedSave && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-200 bg-rose-50 px-6 py-3 text-xs text-rose-800"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <AlertCircle
                  className="h-4 w-4 shrink-0 text-rose-600"
                  aria-hidden="true"
                />
                Ticket #{failedSave.ticketId}: {failedSave.errorMessage}
              </span>
              <button
                type="button"
                disabled={pendingSave !== null}
                onClick={() => void handleRetry()}
                className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 text-xs font-medium text-white shadow-xs transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                Retry
              </button>
            </div>
          )}

          {isLoading ? (
            <LoadingState />
          ) : fetchError ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center px-6 py-14 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">
                Failed to load tickets
              </h3>
              <p className="mt-1 text-sm text-slate-600">{fetchError}</p>
              <button
                type="button"
                onClick={() => void loadTickets()}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </button>
            </div>
          ) : filteredTickets.length === 0 ? (
            <EmptyState
              onResetFilter={() => setActiveFilter("All")}
              actionButtonRef={emptyStateButtonRef}
            />
          ) : (
            <TicketList
              tickets={filteredTickets}
              pendingSave={pendingSave}
              failedSave={failedSave}
              onStatusChange={(ticketId, status) =>
                void handleStatusChange(ticketId, status)
              }
              onRetry={() => void handleRetry()}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
