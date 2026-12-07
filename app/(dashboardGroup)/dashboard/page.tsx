import Link from "next/link";
import { ArrowUpRight, Stethoscope, Users } from "lucide-react";
import StatsCards from "../_components/StatsCards";
import PatientsPerDoctorChart from "../_components/PatientsPerDoctorChart";
import PatientTrendChart from "../_components/PatientTrendChart";
import ConditionPieChart from "../_components/ConditionPieChart";
import { getDashboardStats } from "../_actions/dashboardAction";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      {/* Header & Quick Links */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time clinical metrics, doctor workload, and patient trends
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 transition"
          >
            <Stethoscope className="w-3.5 h-3.5 text-sky-400" />
            Manage Doctors
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
          </Link>
          <Link
            href="/patients"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-xs font-semibold text-slate-950 transition"
          >
            <Users className="w-3.5 h-3.5" />
            Manage Patients
          </Link>
        </div>
      </div>

      {/* Top KPI Cards */}
      <StatsCards summary={stats.summary} />

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PatientsPerDoctorChart data={stats.patientsPerDoctor} />
        <PatientTrendChart data={stats.dateStats} />
      </div>

      {/* Bottom Row: Condition Breakdown Pie + Top Specialists Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ConditionPieChart data={stats.conditionBreakdown} />
        </div>

        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-white">
              Specialist Workload Breakdown
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Detailed patient count per doctor and department
            </p>
          </div>

          {stats.patientsPerDoctor.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              No specialist assignments recorded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
                    <th className="pb-3">Doctor</th>
                    <th className="pb-3">Specialization</th>
                    <th className="pb-3 text-right">Assigned Patients</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {stats.patientsPerDoctor.map((item) => (
                    <tr key={item.doctorId} className="hover:bg-slate-800/30">
                      <td className="py-3 font-medium text-slate-200">
                        {item.doctorName}
                      </td>
                      <td className="py-3 text-slate-400">
                        {item.specialization}
                      </td>
                      <td className="py-3 text-right">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                          {item.patientCount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}