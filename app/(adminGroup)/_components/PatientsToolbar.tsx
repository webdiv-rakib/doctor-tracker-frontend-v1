"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Calendar, Filter, RotateCcw, Search, Stethoscope } from "lucide-react";
import type { DoctorOption } from "./PatientFormModal";

interface PatientsToolbarProps {
  conditions: string[];
  doctors: DoctorOption[];
}

export default function PatientsToolbar({
  conditions,
  doctors,
}: PatientsToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [condition, setCondition] = useState(
    searchParams.get("condition") || ""
  );
  const [doctorId, setDoctorId] = useState(searchParams.get("doctorId") || "");
  const [date, setDate] = useState(searchParams.get("date") || "");

  // Debounced search update
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (search.trim()) {
        params.set("search", search.trim());
      } else {
        params.delete("search");
      }
      params.set("page", "1");
      router.push(`${pathname}?${params.toString()}`);
    }, 350);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleFilterChange = (
    key: "condition" | "doctorId" | "date",
    value: string
  ) => {
    if (key === "condition") setCondition(value);
    if (key === "doctorId") setDoctorId(value);
    if (key === "date") setDate(value);

    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleReset = () => {
    setSearch("");
    setCondition("");
    setDoctorId("");
    setDate("");
    router.push(pathname);
  };

  const hasActiveFilters = Boolean(search || condition || doctorId || date);

  return (
    <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search patient by name, condition, or phone..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
        />
      </div>

      {/* Condition Filter */}
      <div className="relative sm:w-48">
        <Filter className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <select
          value={condition}
          onChange={(e) => handleFilterChange("condition", e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
        >
          <option value="">All Conditions</option>
          {conditions.map((cond) => (
            <option key={cond} value={cond}>
              {cond}
            </option>
          ))}
        </select>
      </div>

      {/* Doctor Filter */}
      <div className="relative sm:w-48">
        <Stethoscope className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <select
          value={doctorId}
          onChange={(e) => handleFilterChange("doctorId", e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
        >
          <option value="">All Doctors</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              {doc.name}
            </option>
          ))}
        </select>
      </div>

      {/* Date-wise Filter */}
      <div className="relative sm:w-44">
        <Calendar className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="date"
          value={date}
          onChange={(e) => handleFilterChange("date", e.target.value)}
          className="w-full pl-10 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
        />
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      )}
    </div>
  );
}