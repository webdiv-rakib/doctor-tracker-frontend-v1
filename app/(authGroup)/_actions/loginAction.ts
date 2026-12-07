"use server";

import { cookies } from "next/headers";

export interface LoginActionState {
  success: boolean;
  message: string;
}

export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return {
      success: false,
      message: "Email and password are required.",
    };
  }

  const baseUrl =
    process.env.BACKEND_APP_URL || process.env.NEXT_PUBLIC_BACKEND_APP_URL;

  if (!baseUrl) {
    return {
      success: false,
      message: "BACKEND_APP_URL is not configured in .env",
    };
  }

  try {
    const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Invalid email or password.",
      };
    }

    const cookieStore = await cookies();

    // 1. Extract accessToken from response body or Set-Cookie header
    let accessToken: string | undefined =
      result?.data?.accessToken || result?.data?.token || result?.accessToken;

    const setCookieHeader = response.headers.get("set-cookie");

    if (!accessToken && setCookieHeader) {
      const accessMatch = setCookieHeader.match(/(?:accessToken|token)=([^;]+)/);
      if (accessMatch?.[1]) {
        accessToken = accessMatch[1];
      }
    }

    if (accessToken) {
      cookieStore.set("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
    }

    // 2. Also persist refreshToken if returned by backend
    let refreshToken: string | undefined =
      result?.data?.refreshToken || result?.refreshToken;

    if (!refreshToken && setCookieHeader) {
      const refreshMatch = setCookieHeader.match(/refreshToken=([^;]+)/);
      if (refreshMatch?.[1]) {
        refreshToken = refreshMatch[1];
      }
    }

    if (refreshToken) {
      cookieStore.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30, // 30 days
      });
    }

    return {
      success: true,
      message: result?.message || "Login successful!",
    };
  } catch (error) {
    console.error("Login Action Error:", error);
    return {
      success: false,
      message: "Unable to connect to the server. Please try again.",
    };
  }
}