import { serverFetch } from "@/lib/serverFetch";
import { Building2, Mail, Phone, Stethoscope } from "lucide-react";
import AddDoctorModal from "../_components/AddDoctorModal";

interface Doctor {
  _id: string;
  name: string;
  specialization: string;
  email?: string;
  phone?: string;
  hospital?: string;
}

interface DoctorsResponse {
  success: boolean;
  data: Doctor[];
}

export default async function DoctorsPage() {
  const res = await serverFetch<DoctorsResponse>("/api/v1/doctors");
  const doctors = res?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Doctors Directory
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage specialists and add new doctors to the clinic
          </p>
        </div>
        <AddDoctorModal />
      </div>

      {doctors.length === 0 ? (
        <div className="p-12 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
          <Stethoscope className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">No doctors found</p>
          <p className="text-xs text-slate-500 mt-1">
            Click &ldquo;Add Doctor&rdquo; to create your first specialist record.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {doctors.map((doctor) => (
            <div
              key={doctor._id}
              className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition space-y-4"
            >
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}