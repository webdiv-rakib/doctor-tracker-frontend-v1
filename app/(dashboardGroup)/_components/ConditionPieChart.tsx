"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { ConditionBreakdownItem } from "@/lib/types";

const COLORS = ["#38bdf8", "#34d399", "#a78bfa", "#fbbf24", "#f87171", "#2dd4bf"];

export default function ConditionPieChart({
  data,
}: {
  data: ConditionBreakdownItem[];
}) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">
          Top Medical Conditions
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Breakdown of most frequent patient diagnoses
        </p>
      </div>

      {data.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-sm text-slate-500">
          No medical conditions recorded yet.
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="condition"
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.condition}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "12px",
                  color: "#f8fafc",
                  fontSize: "12px",
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                wrapperStyle={{ fontSize: "12px", color: "#cbd5e1" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}