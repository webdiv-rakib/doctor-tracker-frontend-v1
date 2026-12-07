import Link from "next/link";
import { serverFetch } from "@/lib/serverFetch";
import {
  ArrowRight,
  Building2,
  Calendar,
  Mail,
  Phone,
  Stethoscope,
} from "lucide-react";
import AddDoctorModal from "../_components/AddDoctorModal";
import DoctorsToolbar from "../_components/DoctorsToolbar";
import PaginationControls from "@/components/PaginationControls";

interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  email?: string;
  phone?: string;
  hospital?: string;
  createdAt?: string;
}

interface DoctorsResponse {
  success: boolean;
  data: Doctor[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface DoctorsPageProps {
  searchParams: Promise<{
    search?: string;
    specialization?: string;
    date?: string;
    page?: string;
  }>;
}

export default async function DoctorsPage({ searchParams }: DoctorsPageProps) {
  const resolvedParams = await searchParams;
  const search = resolvedParams.search || "";
  const specialization = resolvedParams.specialization || "";
  const date = resolvedParams.date || "";
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);
  const limit = 6;

  // Build backend query string
  const query = new URLSearchParams();
  if (search) query.set("search", search);
  if (specialization) query.set("specialization", specialization);
  if (date) query.set("date", date);
  query.set("page", String(currentPage));
  query.set("limit", String(limit));

  const [filteredRes, allDoctorsRes] = await Promise.all([
    serverFetch<DoctorsResponse>(`/api/v1/doctors?${query.toString()}`),
    serverFetch<DoctorsResponse>("/api/v1/doctors?limit=100"),
  ]);

  let doctors = filteredRes?.data || [];
  const allDoctors = allDoctorsRes?.data || [];

  // Fallback client-side safety filter if backend ignores date or extra query params
  if (date && doctors.length > 0) {
    doctors = doctors.filter(
      (doc) => doc.createdAt && doc.createdAt.startsWith(date)
    );
  }

  // Extract unique specializations for filter dropdown
  const specializations = Array.from(
    new Set(allDoctors.map((d) => d.specialization).filter(Boolean))
  );

  // Use backend pagination meta if returned, otherwise paginate cleanly
  const totalItems = filteredRes?.meta?.total ?? doctors.length;
  const totalPages =
    filteredRes?.meta?.totalPages ?? Math.max(1, Math.ceil(totalItems / limit));

  const paginatedDoctors = filteredRes?.meta
    ? doctors
    : doctors.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Doctors Directory
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Search, filter, and manage specialists and their patient lists
          </p>
        </div>
        <AddDoctorModal />
      </div>

      {/* Search & Filter Toolbar */}
      <DoctorsToolbar specializations={specializations} />

      {/* Doctors Grid */}
      {paginatedDoctors.length === 0 ? (
        <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
          <Stethoscope className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">No matching doctors found</p>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search or filter criteria, or add a new doctor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginatedDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-white text-base">
                      {doctor.name}
                    </h2>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      {doctor.specialization}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                  {doctor.hospital && (
                    <p className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {doctor.hospital}
                    </p>
                  )}
                  {doctor.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      {doctor.email}
                    </p>
                  )}
                  {doctor.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                      {doctor.phone}
                    </p>
                  )}
                  {doctor.createdAt && (
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      Joined {new Date(doctor.createdAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>

              {/* View Assigned Patients Action */}
              <Link
                href={`/doctors/${doctor._id}`}
                className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-sky-500/10 border border-slate-800 hover:border-sky-500/30 text-xs font-medium text-slate-300 hover:text-sky-400 transition"
              >
                <span>View Assigned Patients</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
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