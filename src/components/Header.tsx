import { Headset } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
            <Headset className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              SupportDesk
            </span>
            <span className="ml-2.5 inline-block border-l border-slate-200 pl-2.5 text-xs font-medium text-slate-500">
              Ticket Management
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
