export interface DashboardSummary {
    totalDoctors: number;
    totalPatients: number;
    avgPatientsPerDoctor: number;
}

export interface PatientsPerDoctorItem {
    doctorId: string;
    doctorName: string;
    specialization: string;
    patientCount: number;
}

export interface DateStatItem {
    date: string;
    patients: number;
}

export interface ConditionBreakdownItem {
    condition: string;
    count: number;
}

export interface DashboardStatsData {
    summary: DashboardSummary;
    patientsPerDoctor: PatientsPerDoctorItem[];
    dateStats: DateStatItem[];
    conditionBreakdown: ConditionBreakdownItem[];
    filterOptions?: {
        specializations: string[];
        conditions: string[];
    };
}