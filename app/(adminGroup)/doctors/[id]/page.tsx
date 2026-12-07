import Link from "next/link";
import { serverFetch } from "@/lib/serverFetch";
import {
    ArrowLeft,
    Building2,
    Mail,
    Phone,
    Stethoscope,
    Users,
} from "lucide-react";
import AddPatientUnderDoctorModal from "../../_components/AddPatientUnderDoctorModal";
import DeletePatientButton from "../../_components/DeletePatientButton";

interface PatientItem {
    _id: string;
    name: string;
    age?: number;
    gender?: string;
    condition: string;
    phone?: string;
    createdAt?: string;
}

interface DoctorDetails {
    _id: string;
    name: string;
    specialization: string;
    hospital?: string;
    email?: string;
    phone?: string;
    patients?: PatientItem[];
}

interface DoctorDetailResponse {
    success: boolean;
    data: DoctorDetails;
}

export default async function DoctorDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const res = await serverFetch<DoctorDetailResponse>(`/api/v1/doctors/${id}`);
    const doctor = res?.data;

    // Fallback: if backend /doctors/:id doesn't embed patients array, fetch filtered patients
    let patients: PatientItem[] = doctor?.patients || [];
    if (!doctor?.patients) {
        const patientsRes = await serverFetch<{ success: boolean; data: PatientItem[] }>(
            `/api/v1/patients?doctorId=${id}`
        );
        patients = patientsRes?.data || [];
    }

    return (
        <div className="space-y-6">
            {/* Back Navigation */}
            <div>
                <Link
                    href="/doctors"
                    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Doctors Directory
                </Link>
            </div>

            {/* Doctor Profile Header Card */}
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
                        <Stethoscope className="w-7 h-7" />
                    </div>
                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-bold text-white">{doctor.name}</h1>
                            <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20">
                                {doctor.specialization}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                            {doctor.hospital && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Building2 className="w-3.5 h-3.5 text-slate-500" />
                                    {doctor.hospital}
                                </span>
                            )}
                            {doctor.email && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                                    {doctor.email}
                                </span>
                            )}
                            {doctor.phone && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                                    {doctor.phone}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <AddPatientUnderDoctorModal
                    doctorId={doctor._id}
                    doctorName={doctor.name}
                />
            </div>

            {/* Doctor's Patient List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">
                        Assigned Patients ({patients.length})
                    </h2>
                </div>

                {patients.length === 0 ? (
                    <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
                        <Users className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-300 font-medium">
                            No patients assigned to {doctor.name} yet
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Use the button above to assign a patient directly to this specialist.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-2xl bg-slate-900/70 border border-slate-800">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 bg-slate-950/40">
                                    <th className="py-3.5 px-5">Patient Name</th>
                                    <th className="py-3.5 px-5">Age / Gender</th>
                                    <th className="py-3.5 px-5">Condition</th>
                                    <th className="py-3.5 px-5">Phone</th>
                                    <th className="py-3.5 px-5 text-right">Remove</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/80 text-sm">
                                {patients.map((patient) => (
                                    <tr
                                        key={patient._id}
                                        className="hover:bg-slate-800/30 transition"
                                    >
                                        <td className="py-3.5 px-5 font-medium text-white">
                                            {patient.name}
                                        </td>
                                        <td className="py-3.5 px-5 text-slate-400">
                                            {patient.age ? `${patient.age} yrs` : "—"}
                                            {patient.gender ? ` • ${patient.gender}` : ""}
                                        </td>
                                        <td className="py-3.5 px-5">
                                            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                {patient.condition}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-5 text-slate-400">
                                            {patient.phone || "—"}
                                        </td>
                                        <td className="py-3.5 px-5 text-right">
                                            <DeletePatientButton
                                                patientId={patient._id}
                                                patientName={patient.name}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}