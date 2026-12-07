import Link from "next/link";
import { serverFetch } from "@/lib/serverFetch";
import { Stethoscope, Users } from "lucide-react";
import PatientFormModal, {
  type DoctorOption,
  type PatientRecord,
} from "../_components/PatientFormModal";
import DeletePatientButton from "../_components/DeletePatientButton";
import PatientsToolbar from "../_components/PatientsToolbar";
import PaginationControls from "@/components/PaginationControls";

interface ExtendedPatientRecord extends PatientRecord {
  createdAt?: string;
}

interface PatientsResponse {
  success: boolean;
  data: ExtendedPatientRecord[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface DoctorsResponse {
  success: boolean;
  data: DoctorOption[];
}

interface PatientsPageProps {
  searchParams: Promise<{
    search?: string;
    condition?: string;
    doctorId?: string;
    date?: string;
    page?: string;
  }>;
}

export default async function PatientsPage({
  searchParams,
}: PatientsPageProps) {
  const resolvedParams = await searchParams;
  const search = resolvedParams.search || "";
  const condition = resolvedParams.condition || "";
  const doctorId = resolvedParams.doctorId || "";
  const date = resolvedParams.date || "";
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);
  const limit = 8;

  const query = new URLSearchParams();
  if (search) query.set("search", search);
  if (condition) query.set("condition", condition);
  if (doctorId) query.set("doctorId", doctorId);
  if (date) query.set("date", date);
  query.set("page", String(currentPage));
  query.set("limit", String(limit));

  const [filteredRes, allPatientsRes, doctorsRes] = await Promise.all([
    serverFetch<PatientsResponse>(`/api/v1/patients?${query.toString()}`),
    serverFetch<PatientsResponse>("/api/v1/patients?limit=100"),
    serverFetch<DoctorsResponse>("/api/v1/doctors?limit=100"),
  ]);

  let patients = filteredRes?.data || [];
  const allPatients = allPatientsRes?.data || [];
  const doctors = doctorsRes?.data || [];

  // Fallback client-side date filter if backend ignores date query param
  if (date && patients.length > 0) {
    patients = patients.filter(
      (p) => p.createdAt && p.createdAt.startsWith(date)
    );
  }

  // Extract unique medical conditions for dropdown filter
  const conditions = Array.from(
    new Set(allPatients.map((p) => p.condition).filter(Boolean))
  );

  const totalItems = filteredRes?.meta?.total ?? patients.length;
  const totalPages =
    filteredRes?.meta?.totalPages ?? Math.max(1, Math.ceil(totalItems / limit));

  const paginatedPatients = filteredRes?.meta
    ? patients
    : patients.slice((currentPage - 1) * limit, currentPage * limit);

  const resolveDoctorInfo = (docRef: PatientRecord["doctorId"]) => {
    if (typeof docRef === "object" && docRef?.name) {
      return { id: docRef._id, name: docRef.name };
    }
    const found = doctors.find((d) => d._id === docRef);
    return found
      ? { id: found._id, name: found.name }
      : { id: "", name: "Unassigned" };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Patients Management
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Search, filter, register, and manage patient clinical records
          </p>
        </div>
        <PatientFormModal doctors={doctors} />
      </div>

      {/* Search & Filter Toolbar */}
      <PatientsToolbar conditions={conditions} doctors={doctors} />

      {/* Patients Table */}
      {paginatedPatients.length === 0 ? (
        <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
          <Users className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">No matching patients found</p>
          <p className="text-xs text-slate-500 mt-1">
            Try clearing filters or register a new patient record.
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
                <th className="py-3.5 px-5">Registered</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {paginatedPatients.map((patient) => {
                const docInfo = resolveDoctorInfo(patient.doctorId);

                return (
                  <tr
                    key={patient._id}
                    className="hover:bg-slate-800/30 transition"
                  >
                    <td className="py-3.5 px-5">
                      <p className="font-medium text-white">{patient.name}</p>
                      {patient.phone && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {patient.phone}
                        </p>
                      )}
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
                      {docInfo.id ? (
                        <Link
                          href={`/doctors/${docInfo.id}`}
                          className="inline-flex items-center gap-1.5 hover:text-sky-400 transition"
                        >
                          <Stethoscope className="w-3.5 h-3.5 text-sky-400" />
                          {docInfo.name}
                        </Link>
                      ) : (
                        <span className="text-slate-500">{docInfo.name}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-slate-400">
                      {patient.createdAt
                        ? new Date(patient.createdAt).toLocaleDateString()
                        : "—"}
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
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
      />
    </div>
  );
}