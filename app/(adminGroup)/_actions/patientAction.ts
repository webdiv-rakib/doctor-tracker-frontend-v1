"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";

export interface PatientActionState {
    success: boolean;
    message: string;
}

export async function createPatientAction(
    _prevState: PatientActionState,
    formData: FormData
): Promise<PatientActionState> {
    const name = formData.get("name")?.toString().trim();
    const ageRaw = formData.get("age")?.toString().trim();
    const gender = formData.get("gender")?.toString().trim();
    const condition = formData.get("condition")?.toString().trim();
    const doctorId = formData.get("doctorId")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();

    if (!name || !condition || !doctorId) {
        return {
            success: false,
            message: "Patient name, medical condition, and assigned doctor are required.",
        };
    }

    try {
        const res = await serverFetch("/api/v1/patients", {
            method: "POST",
            body: JSON.stringify({
                name,
                condition,
                doctorId,
                ...(ageRaw ? { age: Number(ageRaw) } : {}),
                ...(gender ? { gender } : {}),
                ...(phone ? { phone } : {}),
            }),
        });

        revalidatePath("/patients");
        revalidatePath("/dashboard");

        return {
            success: true,
            message: res?.message || "Patient registered successfully!",
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Failed to register patient.",
        };
    }
}

export async function updatePatientAction(
    _prevState: PatientActionState,
    formData: FormData
): Promise<PatientActionState> {
    const id = formData.get("id")?.toString().trim();
    const name = formData.get("name")?.toString().trim();
    const ageRaw = formData.get("age")?.toString().trim();
    const gender = formData.get("gender")?.toString().trim();
    const condition = formData.get("condition")?.toString().trim();
    const doctorId = formData.get("doctorId")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();

    if (!id || !name || !condition || !doctorId) {
        return {
            success: false,
            message: "Patient ID, name, condition, and doctor are required.",
        };
    }

    try {
        const res = await serverFetch(`/api/v1/patients/${id}`, {
            method: "PATCH",
            body: JSON.stringify({
                name,
                condition,
                doctorId,
                ...(ageRaw ? { age: Number(ageRaw) } : {}),
                ...(gender ? { gender } : {}),
                ...(phone ? { phone } : {}),
            }),
        });

        revalidatePath("/patients");
        revalidatePath("/dashboard");

        return {
            success: true,
            message: res?.message || "Patient updated successfully!",
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Failed to update patient.",
        };
    }
}

export async function deletePatientAction(patientId: string): Promise<PatientActionState> {
    if (!patientId) {
        return { success: false, message: "Patient ID is missing." };
    }

    try {
        const res = await serverFetch(`/api/v1/patients/${patientId}`, {
            method: "DELETE",
        });

        revalidatePath("/patients");
        revalidatePath("/dashboard");

        return {
            success: true,
            message: res?.message || "Patient deleted successfully!",
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Failed to delete patient.",
        };
    }
}