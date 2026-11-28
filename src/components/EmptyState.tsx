import type { RefObject } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  onResetFilter: () => void;
  actionButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function EmptyState({
  onResetFilter,
  actionButtonRef,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-slate-900">
        No tickets found
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        No tickets match the selected status.
      </p>
      <button
        ref={actionButtonRef}
        type="button"
        onClick={onResetFilter}
        className="mt-4 inline-flex items-center rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        View all tickets
      </button>
    </div>
  );
}
