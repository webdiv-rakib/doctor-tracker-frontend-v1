import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface FetchOptions extends RequestInit {
    requireAuth?: boolean;
}

export async function serverFetch<T = any>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T> {
    const { requireAuth = true, headers, ...restOptions } = options;

    const baseUrl =
        process.env.BACKEND_APP_URL || process.env.NEXT_PUBLIC_BACKEND_APP_URL;

    if (!baseUrl) {
        throw new Error("BACKEND_APP_URL is not configured in .env");
    }

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (requireAuth && !accessToken) {
        redirect("/login");
    }

    const requestHeaders: Record<string, string> = {
        "Content-Type": "application/json",
        ...(headers as Record<string, string>),
    };

    if (accessToken) {
        requestHeaders["Authorization"] = `Bearer ${accessToken}`;
        requestHeaders["Cookie"] = `accessToken=${accessToken}`;
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
        ...restOptions,
        headers: requestHeaders,
        cache: "no-store",
    });

    if (response.status === 401 && requireAuth) {
        redirect("/login");
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data?.message || `API request failed (${response.status})`);
    }

    return data;
}