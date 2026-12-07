"use client";

import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import type { PatientsPerDoctorItem } from "@/lib/types";

export default function PatientsPerDoctorChart({
    data,
}: {
    data: PatientsPerDoctorItem[];
}) {
    return (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
            <div className="mb-5">
                <h2 className="text-base font-semibold text-white">
                    Patients per Doctor
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                    Assigned patient workload across specialists
                </p>
            </div>

            {data.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-sm text-slate-500">
                    No patient distribution data available yet.
                </div>
            ) : (
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={data}
                            margin={{ top: 10, right: 16, left: -16, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis
                                dataKey="doctorName"
                                stroke="#94a3b8"
                                fontSize={12}
                                tickLine={false}
                            />
                            <YAxis
                                stroke="#94a3b8"
                                fontSize={12}
                                allowDecimals={false}
                                tickLine={false}
                            />
                            <Tooltip
                                cursor={{ fill: "#1e293b", opacity: 0.4 }}
                                contentStyle={{
                                    backgroundColor: "#0f172a",
                                    borderColor: "#334155",
                                    borderRadius: "12px",
                                    color: "#f8fafc",
                                    fontSize: "12px",
                                }}
                            />
                            <Bar
                                dataKey="patientCount"
                                name="Patients"
                                fill="#38bdf8"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={48}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}