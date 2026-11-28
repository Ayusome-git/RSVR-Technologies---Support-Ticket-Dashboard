import { Loader2 } from "lucide-react";

export function LoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center px-6 py-14 text-center"
    >
      <Loader2
        className="h-7 w-7 animate-spin text-indigo-600"
        aria-hidden="true"
      />
      <p className="mt-3 text-sm font-medium text-slate-700">
        Loading tickets...
      </p>
      <div className="mt-6 w-full max-w-md space-y-2.5" aria-hidden="true">
        <div className="h-10 animate-pulse rounded-lg bg-slate-100" />
        <div className="h-10 animate-pulse rounded-lg bg-slate-100" />
        <div className="h-10 animate-pulse rounded-lg bg-slate-100" />
      </div>
    </div>
  );
}
