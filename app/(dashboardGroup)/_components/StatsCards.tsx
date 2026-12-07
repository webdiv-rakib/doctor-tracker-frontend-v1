import { Activity, Stethoscope, Users } from "lucide-react";
import type { DashboardSummary } from "@/lib/types";

export default function StatsCards({ summary }: { summary: DashboardSummary }) {
  const cards = [
    {
      title: "Total Doctors",
      value: summary.totalDoctors,
      subtitle: "Active registered specialists",
      icon: Stethoscope,
      accent: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    },
    {
      title: "Total Patients",
      value: summary.totalPatients,
      subtitle: "All-time clinical records",
      icon: Users,
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      title: "Avg Patients / Doctor",
      value: summary.avgPatientsPerDoctor,
      subtitle: "Workload distribution ratio",
      icon: Activity,
      accent: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition flex items-start justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-400">{card.title}</p>
              <p className="text-3xl font-bold text-white mt-2">{card.value}</p>
              <p className="text-xs text-slate-500 mt-1.5">{card.subtitle}</p>
            </div>
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${card.accent}`}
            >
              <Icon className="w-6 h-6" />
            </div>
          </div>
        );
      })}
    </div>
  );
}