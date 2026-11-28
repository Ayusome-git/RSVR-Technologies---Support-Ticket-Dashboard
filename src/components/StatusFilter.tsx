import type { RefObject } from "react";
import { TICKET_FILTERS, type TicketFilter } from "../types/ticket";

interface StatusFilterProps {
  activeFilter: TicketFilter;
  onFilterChange: (filter: TicketFilter) => void;
  activeFilterButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function StatusFilter({
  activeFilter,
  onFilterChange,
  activeFilterButtonRef,
}: StatusFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter tickets by status"
      className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1"
    >
      {TICKET_FILTERS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            ref={isActive ? activeFilterButtonRef : undefined}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(filter)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              isActive
                ? "bg-indigo-600 text-white shadow-xs"
                : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
