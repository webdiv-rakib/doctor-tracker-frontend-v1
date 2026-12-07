"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/serverFetch";

export interface CreateDoctorState {
    success: boolean;
    message: string;
}

export async function createDoctorAction(
    _prevState: CreateDoctorState,
    formData: FormData
): Promise<CreateDoctorState> {
    const name = formData.get("name")?.toString().trim();
    const specialization = formData.get("specialization")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const hospital = formData.get("hospital")?.toString().trim();

    if (!name || !specialization) {
        return {
            success: false,
            message: "Doctor name and specialization are required.",
        };
    }

    try {
        const res = await serverFetch("/api/v1/doctors", {
            method: "POST",
            body: JSON.stringify({
                name,
                specialization,
                ...(email ? { email } : {}),
                ...(phone ? { phone } : {}),
                ...(hospital ? { hospital } : {}),
            }),
        });

        revalidatePath("/doctors");
        revalidatePath("/dashboard");

        return {
            success: true,
            message: res?.message || "Doctor created successfully!",
        };
    } catch (error: any) {
        return {
            success: false,
            message: error?.message || "Failed to create doctor.",
        };
    }
}