"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logoutAction() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const baseUrl =
        process.env.BACKEND_APP_URL || process.env.NEXT_PUBLIC_BACKEND_APP_URL;

    if (baseUrl && accessToken) {
        try {
            await fetch(`${baseUrl}/api/v1/auth/logout`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    Cookie: `accessToken=${accessToken}`,
                },
                cache: "no-store",
            });
        } catch {
            // Proceed to clear cookies even if backend call fails
        }
    }

    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    redirect("/login");
}