import { serverFetch } from "@/lib/serverFetch";
import { Stethoscope, Users } from "lucide-react";
import PatientFormModal, {
    type DoctorOption,
    type PatientRecord,
} from "../_components/PatientFormModal";
import DeletePatientButton from "../_components/DeletePatientButton";

interface PatientsResponse {
    success: boolean;
    data: PatientRecord[];
}

interface DoctorsResponse {
    success: boolean;
    data: DoctorOption[];
}

export default async function PatientsPage() {
    const [patientsRes, doctorsRes] = await Promise.all([
        serverFetch<PatientsResponse>("/api/v1/patients"),
        serverFetch<DoctorsResponse>("/api/v1/doctors"),
    ]);

    const patients = patientsRes?.data || [];
    const doctors = doctorsRes?.data || [];

    const getDoctorName = (doctorId: PatientRecord["doctorId"]) => {
        if (typeof doctorId === "object" && doctorId?.name) {
            return doctorId.name;
        }
        const found = doctors.find((d) => d._id === doctorId);
        return found ? found.name : "Unassigned";
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                        Patients Management
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Register patients, assign specialists, and update medical records
                    </p>
                </div>
                <PatientFormModal doctors={doctors} />
            </div>

            {patients.length === 0 ? (
                <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
                    <Users className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-300 font-medium">No patients registered yet</p>
                    <p className="text-xs text-slate-500 mt-1">
                        Click &ldquo;Add Patient&rdquo; to register a patient under a doctor.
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
                                <th className="py-3.5 px-5">Assigned Doctor</th>
                                <th className="py-3.5 px-5">Phone</th>
                                <th className="py-3.5 px-5 text-right">Actions</th>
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
                                    <td className="py-3.5 px-5 text-slate-300">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Stethoscope className="w-3.5 h-3.5 text-sky-400" />
                                            {getDoctorName(patient.doctorId)}
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-5 text-slate-400">
                                        {patient.phone || "—"}
                                    </td>
                                    <td className="py-3.5 px-5">
                                        <div className="flex items-center justify-end gap-2">
                                            <PatientFormModal doctors={doctors} patient={patient} />
                                            <DeletePatientButton
                                                patientId={patient._id}
                                                patientName={patient.name}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}