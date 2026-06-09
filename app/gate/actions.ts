/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use server";

import { headers, cookies } from "next/headers";
import { supabaseAdmin } from "@/lib/supabase";
import { sendAgreementEmail } from "@/lib/email";
import {
  generateReference,
  validateAgreement,
  AGREE_COOKIE,
  type AgreementInput,
} from "@/lib/agreement";

export type SignResult =
  | { ok: true; reference: string }
  | { ok: false; error: string };

/**
 * Records a signed confidentiality agreement: validates, stores in Supabase
 * (if configured), emails the signer + CXLLAB witness (if configured), and
 * sets the gate cookie. Email/DB failures are logged but never block the
 * signer — the agreement is recorded by whichever channel is available.
 */
export async function signAgreement(
  _prev: SignResult | null,
  formData: FormData,
): Promise<SignResult> {
  const input: AgreementInput = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim().toLowerCase(),
    company: String(formData.get("company") || "").trim(),
    signatureDataUrl: String(formData.get("signature") || ""),
    agreedTerms: formData.get("agreedTerms") === "on",
    agreedAuthorized: formData.get("agreedAuthorized") === "on",
  };

  const valid = validateAgreement(input);
  if (!valid.ok) return { ok: false, error: valid.error };

  const h = await headers();
  const ipAddress = h.get("x-nf-client-connection-ip")
    ?? h.get("x-forwarded-for")?.split(",")[0].trim()
    ?? "unknown";
  const userAgent = h.get("user-agent") ?? "unknown";
  const reference = generateReference();
  const signedAt = new Date().toISOString();

  // 1) Store in Supabase (best-effort).
  if (supabaseAdmin) {
    const { error } = await supabaseAdmin.from("pitch_agreements").insert({
      reference,
      name: input.name,
      email: input.email,
      company: input.company,
      signature_data_url: input.signatureDataUrl,
      ip_address: ipAddress,
      user_agent: userAgent,
      agreed_authorized: input.agreedAuthorized,
      pitch_for: "vitzou",
      signed_at: signedAt,
    });
    if (error) console.error("[gate] supabase insert failed", error.message);
  } else {
    console.warn(
      `[gate] AGREEMENT (no DB configured) ${reference} ${input.email} ${ipAddress} ${signedAt}`,
    );
  }

  // 2) Email the signer + CXLLAB witness (best-effort).
  await sendAgreementEmail({
    reference,
    name: input.name,
    email: input.email,
    company: input.company,
    signatureDataUrl: input.signatureDataUrl,
    ipAddress,
    userAgent,
    signedAt,
  });

  // 3) Set the gate cookie — they are now a signed visitor for 90 days.
  const cookieStore = await cookies();
  cookieStore.set(AGREE_COOKIE, reference, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 90,
  });

  return { ok: true, reference };
}

export type BypassResult = { ok: true } | { ok: false; error: string };

/**
 * Developer bypass — sets the gate cookie without signing, behind a password.
 * For CXLLAB internal use only (walkthroughs, dev). Never advertised to clients.
 */
export async function devBypass(
  _prev: BypassResult | null,
  formData: FormData,
): Promise<BypassResult> {
  const password = String(formData.get("password") || "");
  const expected = process.env.DEV_BYPASS_PASSWORD || "passwordforadmin";
  if (password !== expected) {
    return { ok: false, error: "Incorrect developer password." };
  }
  const cookieStore = await cookies();
  cookieStore.set(AGREE_COOKIE, "DEV-BYPASS", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return { ok: true };
}
