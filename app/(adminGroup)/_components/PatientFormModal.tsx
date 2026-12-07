"use client";

import { useActionState, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, X } from "lucide-react";
import { createPatientAction, PatientActionState, updatePatientAction } from "../_actions/patientAction";


export interface DoctorOption {
  _id: string;
  name: string;
  specialization: string;
}

export interface PatientRecord {
  _id: string;
  name: string;
  age?: number;
  gender?: string;
  condition: string;
  phone?: string;
  doctorId: string | { _id: string; name: string; specialization?: string };
}

interface PatientFormModalProps {
  doctors: DoctorOption[];
  patient?: PatientRecord;
}

const initialState: PatientActionState = {
  success: false,
  message: "",
};

export default function PatientFormModal({
  doctors,
  patient,
}: PatientFormModalProps) {
  const isEdit = Boolean(patient);
  const [isOpen, setIsOpen] = useState(false);

  const [state, formAction, isPending] = useActionState(
    isEdit ? updatePatientAction : createPatientAction,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      setIsOpen(false);
    }
  }, [state.success]);

  const defaultDoctorId =
    typeof patient?.doctorId === "object"
      ? patient.doctorId?._id
      : patient?.doctorId || "";

  return (
    <>
      {isEdit ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          title="Edit Patient"
          className="p-2 rounded-lg bg-slate-800/80 hover:bg-sky-500/20 text-slate-300 hover:text-sky-400 transition cursor-pointer"
        >
          <Pencil className="w-4 h-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Patient
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl text-left">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-white">
                {isEdit ? "Update Patient Record" : "Register New Patient"}
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {state.message && !state.success && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {state.message}
              </div>
            )}

            <form action={formAction} className="space-y-4">
              {isEdit && <input type="hidden" name="id" value={patient?._id} />}

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Patient Full Name *
                </label>
                <input
                  name="name"
                  required
                  defaultValue={patient?.name || ""}
                  placeholder="Tanvir Hasan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Assign Doctor *
                </label>
                <select
                  name="doctorId"
                  required
                  defaultValue={defaultDoctorId}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="" disabled>
                    Select a specialist...
                  </option>
                  {doctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name} ({doc.specialization})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Medical Condition / Diagnosis *
                </label>
                <input
                  name="condition"
                  required
                  defaultValue={patient?.condition || ""}
                  placeholder="Hypertension"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Age
                  </label>
                  <input
                    name="age"
                    type="number"
                    min={0}
                    max={130}
                    defaultValue={patient?.age ?? ""}
                    placeholder="34"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Gender
                  </label>
                  <select
                    name="gender"
                    defaultValue={patient?.gender || ""}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Phone Number
                </label>
                <input
                  name="phone"
                  defaultValue={patient?.phone || ""}
                  placeholder="+880 18..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition cursor-pointer disabled:opacity-60"
                >
                  {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isEdit ? "Update Patient" : "Save Patient"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}