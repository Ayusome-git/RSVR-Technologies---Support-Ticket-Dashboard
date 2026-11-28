import { AlertCircle, CheckCircle2, Clock, Layers } from "lucide-react";
import type { TicketStatsData } from "../hooks/useTickets";

interface TicketStatsProps {
  stats: TicketStatsData;
}

export function TicketStats({ stats }: TicketStatsProps) {
  const cards = [
    {
      label: "Total Tickets",
      value: stats.total,
      icon: Layers,
      iconBg: "bg-slate-100 text-slate-700",
    },
    {
      label: "Open",
      value: stats.open,
      icon: AlertCircle,
      iconBg: "bg-amber-50 text-amber-700",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      icon: Clock,
      iconBg: "bg-blue-50 text-blue-700",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <section aria-label="Ticket summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                {card.value}
              </p>
            </div>
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
