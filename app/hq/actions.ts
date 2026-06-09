/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_HQ_CREDENTIALS, HQ_COOKIE, createHqToken } from "@/lib/auth";

export type LoginState = { error?: string };

/**
 * Validates demo HQ credentials and sets a signed session cookie.
 * Demo only — in production this becomes magic-link auth tied to staff
 * Supabase accounts with per-user roles.
 */
export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");

  if (
    username !== DEMO_HQ_CREDENTIALS.username ||
    password !== DEMO_HQ_CREDENTIALS.password
  ) {
    return { error: "Incorrect username or password." };
  }

  const token = await createHqToken(username);
  const cookieStore = await cookies();
  cookieStore.set(HQ_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
  });

  redirect("/hq");
}

/** Clears the HQ session and returns to the login screen. */
export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(HQ_COOKIE);
  redirect("/hq/login");
}
