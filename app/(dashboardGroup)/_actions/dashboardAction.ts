"use server";

import { serverFetch } from "@/lib/serverFetch";
import type { DashboardStatsData } from "@/lib/types";

interface DashboardStatsResponse {
  success: boolean;
  message: string;
  data: DashboardStatsData;
}

export async function getDashboardStats(): Promise<DashboardStatsData> {
  const res = await serverFetch<DashboardStatsResponse>(
    "/api/v1/dashboard/stats"
  );

  return (
    res?.data || {
      summary: {
        totalDoctors: 0,
        totalPatients: 0,
        avgPatientsPerDoctor: 0,
      },
      patientsPerDoctor: [],
      dateStats: [],
      conditionBreakdown: [],
    }
  );
}